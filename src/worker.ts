/**
 * Cloudflare runs this for /files/releases.json, see `wrangler.jsonc`: the newest version of each channel, its date, and
 * the addresses and SHA-256 of its files. Everything else on the site is static.
 *
 * Browsers can't read it from GitHub themselves: the files of releases don't allow it, and the API only answers a few
 * requests an hour. The download page works without it too, as Cloudflare's free plan has a daily limit.
 */
import { type Channel, FILES, type FileName } from './data/downloads';
import { REPOSITORY } from './data/site';

/** What is in releases.json. A channel without a release has null. */
export type Releases = Record<Channel['id'], Release | null>;

export interface Release {
  version: string;
  date: string;
  files: Record<FileName, { address: string; sha256?: string }>;
}

/** What Jolt's updater reads, of which this needs a part. */
interface Feed {
  channel: Channel['id'];
  version: string;
  date: string;
  files: Record<string, { url: string; sha256: string }>;
}

const SECONDS = 60;

/**
 * A file of the newest release, or nothing if there is no such release or file. All visitors near one of Cloudflare's
 * data centers share what it read. `fetch` can't cache it: GitHub leads to another address each time.
 */
async function read(address: string): Promise<string | undefined> {
  const cache = (caches as unknown as { default: Cache }).default;
  const kept = await cache.match(address);
  if (kept) return ((await kept.json()) as string | null) ?? undefined;
  const response = await fetch(address);
  if (!response.ok && response.status !== 404) throw new Error(`${address}: ${response.status}`);
  const text = response.ok ? await response.text() : null;
  await cache.put(address, Response.json(text, { headers: { 'Cache-Control': `max-age=${SECONDS}` } }));
  return text ?? undefined;
}

async function release(channel: Channel['id'], address: string): Promise<Release | null> {
  const text = await read(address);
  if (!text) return null;
  const feed: Feed = JSON.parse(JSON.parse(text).feed);
  if (feed.channel !== channel) throw new Error('Unexpected update channel');
  const updates = Object.values(feed.files);
  // Fetch checksums from this exact release, even if the feed advances between requests.
  const folder = new URL('.', updates[0].url).href;
  if (!folder.startsWith(`${REPOSITORY}/releases/download/`)) throw new Error('Unexpected release URL');
  const list = await read(`${folder}SHA256SUMS`);
  const sums = new Map(updates.map((file) => [file.url.split('/').pop()!, file.sha256]));
  for (const line of (list ?? '').split('\n')) {
    const match = /^([0-9a-f]{64}) [ *](\S+)$/.exec(line);
    if (match) sums.set(match[2], match[1]);
  }
  const files = {} as Release['files'];
  for (const name of FILES) {
    const file = `jolt-${feed.version}-${name}`;
    files[name] = { address: new URL(file, updates[0].url).href, sha256: sums.get(file) };
  }
  return { version: feed.version, date: feed.date, files };
}

export default {
  async fetch(request: Request, env: { ASSETS: { fetch(request: Request): Promise<Response> } }): Promise<Response> {
    if (new URL(request.url).pathname !== '/files/releases.json') return env.ASSETS.fetch(request);
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405 });
    try {
      const [stable, canary] = await Promise.all([
        release('stable', `${REPOSITORY}/releases/latest/download/stable.json`),
        release('canary', 'https://updates.jolteditor.com/canary.json'),
      ]);
      return Response.json({ stable, canary } satisfies Releases, {
        headers: { 'Cache-Control': `public, max-age=${SECONDS}`, 'X-Content-Type-Options': 'nosniff' },
      });
    } catch (error) {
      console.error(error);
      return new Response(null, { status: 502 });
    }
  },
};
