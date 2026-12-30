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

The original Vimeo embed is private; both film pages embed the distributor’s
public trailer through YouTube’s privacy-enhanced player, with a direct link
below it. The original school-material download was incomplete or unavailable, so
both pages link to the booklet from Methode Film. The Publik-Forum JPG had no
available capture; its citation is preserved. The privacy notice is the archived
text and still describes the old WordPress site; review it against the deployed
site and hosting setup before publishing.
