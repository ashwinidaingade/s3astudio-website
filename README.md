# S3A Studio website

The official S3A Studio site at [s3astudio.in](https://s3astudio.in/) uses static HTML, CSS and JavaScript. GitHub Pages serves the repository root. No build or package installation is required.

## Local preview

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and open [the local homepage](http://127.0.0.1:8000/). Use HTTP to test video captions and the root-relative links on the custom 404 page.

## Games

| Game | Detail page | Planned platforms | Screenshots |
| --- | --- | --- | --- |
| Number Overdrive | [Guide](games/number-overdrive.html) | Android first, then iOS | 6 |
| Number Surge | [Guide](games/number-surge.html) | Android | 8 |

Both games are in development. Each page links directly to a portrait trailer and full-size screenshots. JavaScript adds a modal viewer with native video controls, English captions, previous and next buttons, arrow keys and Escape. Trailers download on demand.

- The homepage and [catalogue](games.html) use static game cards so visitors can browse with scripts disabled. Update both pages and the corresponding guide when release plans change. Add verified store links to the guide at launch.
- Keep artwork in `assets/images/<game-slug>/`. Each game uses its store feature graphic, a WebP cover for the site and 540-pixel-wide WebP screenshot thumbnails. The original phone captures come from the games’ store listing folders.
- Keep the matching MP4 and English WebVTT files together in `assets/videos/`. The player derives the caption filename by replacing `.mp4` with `.en.vtt`.
- When adding a game, update the support form options, relevant news, page metadata and `sitemap.xml`.
- The site uses the studio badge from `assets/images/brand/`, Space Grotesk and Inter from Google Fonts, and a local copy of [Oxanium ExtraBold](assets/fonts/Oxanium-OFL.txt) for the featured title.

## Support and publishing

The contact form prepares a local email draft. To change the support address, update `contactEmail` in `assets/js/site-config.js` and the direct email fallback in `contact.html`.

Keep `CNAME`, `app-ads.txt` and `index.html` at the repository root. The ads file contains publisher entries. Preserve those entries unless you have verified replacements. The privacy policy and terms cover this website. Review game-specific disclosures before each store release.

For GitHub Pages, use the root of the `main` branch, the custom domain `s3astudio.in` and HTTPS. Check the mobile menu, game links, captions, gallery navigation and contact draft before publishing.
