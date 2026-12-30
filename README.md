# Warum ich hier bin

Static Eleventy site for <https://warumichhierbin.de>.

```sh
npm ci
npm start       # local preview at http://localhost:8080
npm run build   # output in _site/
```

Deploy `_site/` at the root of a static host. Eleventy builds from local files;
the published pages use local fonts, CSS and images and ship no site JavaScript.

| Page | Source file | Wayback capture |
| --- | --- | --- |
| `/` | `src/index.html` | [German film page](https://web.archive.org/web/20240906150030/https://warumichhierbin.de/) |
| `/en/` | `src/en.html` | [English film page](https://web.archive.org/web/20240814224648/https://warumichhierbin.de/en/) |
| `/impressum/` | `src/impressum.html` | [Impressum](https://web.archive.org/web/20240621203443/https://warumichhierbin.de/impressum/) |
| `/datenschutz/` | `src/datenschutz.html` | [Datenschutz](https://web.archive.org/web/20240814235817/https://warumichhierbin.de/datenschutz/) |

The shared layout is `src/_includes/page.njk`. `src/assets/style.css` adapts the
original WordPress theme. The images are shared by both languages, with smaller
WebP versions of the wide film stills. Recovered PDFs keep their original URLs.

Both film pages use the original full-width Vimeo embed from the archived site.
Vimeo currently reports the video as private and redirects the film’s On Demand
page to an ended listing. The site cannot restore Vimeo playback or purchases.
The original school-material download was incomplete or unavailable, so
both pages link to the booklet from Methode Film. The Publik-Forum JPG had no
available capture; its citation is preserved. The privacy notice is the archived
text and still describes the old WordPress site; review it against the deployed
site and hosting setup before publishing.
