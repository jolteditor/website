# Jolt's website

The source of jolteditor.com, the website of [Jolt](https://github.com/jolteditor/jolt). It is built with
[Astro](https://astro.build) into static files, which Cloudflare Workers serves.

## Working on it

Node 22.23 or later is needed.

| Command | What it does |
|---|---|
| `npm install` | Installs what the site is built with |
| `npm run dev` | Serves the site at `localhost:4321` and shows changes at once |
| `npm run build` | Checks the types and builds the site into `dist` |
| `npm run preview` | Serves `dist` as Cloudflare does, with its headers and the page for wrong addresses |
| `npm run screenshots` | Cuts the site's pictures out of the screenshots in `screenshots` |

## Where things are

| Folder | Contents |
|---|---|
| `src/pages` | One file for each page |
| `src/layouts` | What all pages share: the head, the top bar and the footer |
| `src/components` | Parts of pages. Those of the homepage's scrolling part are in `home` |
| `src/data` | The texts about features, the downloads, the links and the shape of the bolt |
| `src/styles` | Colors, text and buttons |
| `screenshots` | Pictures of Jolt's whole window, 1440 by 900 points at twice the size |
| `public` | Files that are served as they are |

The logo, the icon and the colors come from [jolteditor/brand](https://github.com/jolteditor/brand). Change them there first.

**A new page** is an `.astro` file in `src/pages` that puts its content in `Layout`, as `404.astro` does. Its links to parts
of the homepage are written as `/#download`.

**The homepage** scrolls through seven features, one for each line of the logo's bolt. `src/data/features.ts` has their
names and texts. `src/components/home/tour.ts` turns the scroll position into the numbers that the styles use. Check
changes there on short and narrow windows, on a phone on its side, with reduced motion and without scripts.

## Deploying

`wrangler.jsonc` has the settings for Cloudflare. Once the repository is connected to a Worker named `website`, Cloudflare
builds each push with `npm run build` and deploys `master` with `npx wrangler deploy`.

`updates.jolteditor.com`, which has the update feeds and the install scripts, is a separate site with a
repository of its own, [jolteditor/updates](https://github.com/jolteditor/updates).

## License

[Apache License 2.0](LICENSE). The fonts, [Nunito](https://github.com/googlefonts/nunito) and
[IBM Plex Mono](https://github.com/IBM/plex), are under the SIL Open Font License.

Not affiliated with or endorsed by JetBrains.
