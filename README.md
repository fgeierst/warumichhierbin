# Warum ich hier bin

Static Eleventy site for <https://warumichhierbin.de>.

```sh
npm ci
npm start       # local preview at http://localhost:8080
npm run build   # output in _site/
```

## Accessibility checks

After `npm ci`, run `npx playwright install chromium` once, then run
`npm run test:a11y` after changes. The command builds and serves the site and
runs axe-core on all four pages at 320, 390, and 1440 px. It also checks keyboard
activation of the trailer and scans the expanded trailer descriptions.
The test uses a substitute for the YouTube iframe; it does not certify the live
player, automatic captions, or PDF downloads.

## GitHub Pages

The site is published at <https://fgeierst.github.io/warumichhierbin/> from
`main` → `/docs` using GitHub Pages’ **Deploy from a branch** setting. To publish
an update, run `npm run build:pages`, commit the source and generated `docs/`
changes, then push to `main`. Remove any stale generated files when deleting or
renaming source files, and keep `docs/.nojekyll` so Pages skips Jekyll.

The Pages build prefixes local URLs with `/warumichhierbin/`. The regular build
still targets the root of a static host. The published pages use local fonts,
CSS and images. Only the film pages load the Lite YouTube Embed script, served locally.

| Page | Source file | Wayback capture |
| --- | --- | --- |
| `/` | `src/index.html` | [German film page](https://web.archive.org/web/20240906150030/https://warumichhierbin.de/) |
| `/en/` | `src/en.html` | [English film page](https://web.archive.org/web/20240814224648/https://warumichhierbin.de/en/) |
| `/impressum/` | `src/impressum.html` | [Impressum](https://web.archive.org/web/20240621203443/https://warumichhierbin.de/impressum/) |
| `/datenschutz/` | `src/datenschutz.html` | [Datenschutz](https://web.archive.org/web/20240814235817/https://warumichhierbin.de/datenschutz/) |

The shared layout is `src/_includes/page.njk`. `src/assets/style.css` adapts the
original WordPress theme. The images are shared by both languages, with smaller
WebP versions of the wide film stills. Recovered PDFs keep their original URLs.

Both film pages show the distributor’s official YouTube trailer using Lite YouTube
Embed. The full-width cover is a local WebP made from the image referenced by the
[archived Vimeo player](https://web.archive.org/web/20240906150030id_/https://player.vimeo.com/video/353196677?color=ffffff&title=0&byline=0&portrait=0).
The original school-material download was incomplete or unavailable, so
both pages link to the booklet from Methode Film. The Publik-Forum JPG had no
available capture; its citation is preserved. The privacy notice is the archived
text and still describes the old WordPress site; review it against the deployed
site and hosting setup before publishing.
