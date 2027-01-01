# Jolt's website

The source of jolteditor.com, the website of [Jolt](https://github.com/jolteditor/jolt). It is built with
[Astro](https://astro.build) into static files, which Cloudflare Workers serves. A small script, `src/worker.ts`, answers
`/files/releases.json`.

## Working on it

Node 22.23 or later is needed.

| Command | What it does |
|---|---|
| `npm install` | Installs what the site is built with |
| `npm run dev` | Serves the site at `localhost:4321` and shows changes at once |
| `npm run build` | Checks the types and builds the site into `dist` |
| `npm run preview` | Serves `dist` as Cloudflare does, with its headers, the page for wrong addresses and `/files/releases.json` |
| `npm run screenshots` | Cuts the site's pictures out of the screenshots in `screenshots` |

## Where things are

| Folder | Contents |
|---|---|
| `src/pages` | One file for each page |
| `src/layouts` | What all pages share: the head, the top bar and the footer |
| `src/components` | Parts of pages. Those of the homepage's scrolling part are in `home` |
| `src/data` | The texts about features, the downloads, the links and the shape of the bolt |
| `src/styles` | Colors, text and buttons |
| `screenshots` | Pictures of Jolt's whole window, 1280 by 800 workspace units in dark mode at Retina resolution |
| `public` | Files that are served as they are |

Capture each window in dark mode with the macOS window controls and the project sidebar showing names or icons.
The phone previews use `[left, top, width, height]` in `src/data/crops.json`, measured in the 1280 by 800 workspace.
Run `npm run screenshots` after changing a capture or crop. The enlarged view opens at the center of the preview on phones.

The logo, the icon and the colors come from [jolteditor/brand](https://github.com/jolteditor/brand). Change them there first.

**A new page** is an `.astro` file in `src/pages` that puts its content in `Layout`, as `404.astro` does. Its links to parts
of the homepage are written as `/#features`.

**The homepage** scrolls through seven features, one for each line of the logo's bolt. `src/data/features.ts` has their
names and texts. `src/components/home/tour.ts` turns the scroll position into the numbers that the styles use. Check
changes there on short and narrow windows, on a phone on its side, with reduced motion and without scripts.

**The download page** is at `/download` for the stable version and at `/download/canary`. `src/data/downloads.ts` has the ways
to install Jolt, and `RECOMMEND_CANARY`, which shows the note on the stable version's page. The page's script reads the
versions, dates, hashes and the addresses of the files from `/files/releases.json`. The “Releases on GitHub” link shows
published releases for the selected channel. Download buttons use that link until the file addresses load or if scripts
are disabled. The site reads Canary from `updates.jolteditor.com/canary.json` and fetches the checksum list from
the release named in the feed. Clients get the feed directly from the updates site, independently of this website.
`npm run dev` doesn't have that file: use `npm run build` and `npm run preview` to see it.

## Deploying

`wrangler.jsonc` has the settings for Cloudflare. Once the repository is connected to a Worker named `website`, Cloudflare
builds each push with `npm run build` and deploys `master` with `npx wrangler deploy`.

`updates.jolteditor.com`, which has the update feeds and the install scripts, is a separate site. Its repository is
[jolteditor/updates](https://github.com/jolteditor/updates).

## License

[Apache License 2.0](LICENSE). The fonts, [Nunito](https://github.com/googlefonts/nunito) and
[IBM Plex Mono](https://github.com/IBM/plex), are under the SIL Open Font License.

Not affiliated with or endorsed by JetBrains.
