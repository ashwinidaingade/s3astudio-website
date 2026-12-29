# S3A Studio website

The official S3A Studio site at [s3astudio.in](https://s3astudio.in/) uses static HTML, CSS and JavaScript. GitHub Pages serves the repository root. No build or package installation is required.

## Local preview

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and open [the local homepage](http://127.0.0.1:8000/). Use HTTP to test embedded trailers and the root-relative links on the custom 404 page. Opening HTML files directly uses the YouTube links.

## Games

| Game | Detail page | Platforms | Screenshots |
| --- | --- | --- | --- |
| Number Overdrive | [Guide](games/number-overdrive.html) | [Android, out now](https://play.google.com/store/apps/details?id=com.s3a.numberoverdrive), iOS planned | 6 |
| Number Surge | [Guide](games/number-surge.html) | Android | 8 |
| WattLatch | [Guide](games/wattlatch.html) | Android | 8 |
| BerrySnip | [Guide](games/berrysnip.html) | Android | 8 |

Number Overdrive is out now on Google Play. The other three games are in development. Each game page links to full-size screenshots. Number Overdrive also links to a landscape YouTube trailer and Number Surge to a YouTube Short. Selecting a trailer loads a YouTube player in a dialog, portrait for Shorts and landscape for other videos. Closing the dialog removes the player. Screenshot previews support the arrow keys and Escape.

- The homepage and [catalogue](games.html) use static game cards so visitors can browse with scripts disabled. Update both pages and the corresponding guide when release plans change. Add verified store links to the guide at launch.
- Keep artwork in `assets/images/<game-slug>/`. Use the PNG feature graphic for social previews, a WebP cover on the site, and 432-pixel-wide WebP thumbnails linked to full-size WebP screenshots.
- To replace a trailer, update the `data-trailer` link on the game page and on the homepage if the game is featured. Use `https://www.youtube.com/shorts/VIDEO_ID` for a portrait Short or `https://www.youtube.com/watch?v=VIDEO_ID` for a landscape video. Manage captions and embedding permissions on YouTube. The player uses `youtube-nocookie.com` and loads only after a click. The direct link also works without JavaScript.
- When adding a game, update the support form options, relevant news, page metadata and `sitemap.xml`.
- Serve all assets locally on initial load. The header and footer share a small WebP badge. The fonts in `assets/fonts/` include Latin variable WOFF2 files from Fontsource for [Inter](assets/fonts/inter-OFL.txt) and [Space Grotesk](assets/fonts/space-grotesk-OFL.txt). The featured title uses an ASCII WOFF subset of [Oxanium ExtraBold](assets/fonts/Oxanium-OFL.txt).

## Support and publishing

The contact form prepares a local email draft. To change the support address, update `contactEmail` in `assets/js/site-config.js` and the direct email fallback in `contact.html`.

Keep `CNAME`, `app-ads.txt` and `index.html` at the repository root. The ads file contains publisher entries. Preserve those entries unless you have verified replacements. The privacy policy and terms cover this website. Review game-specific disclosures before each store release.

For GitHub Pages, use the root of the `main` branch, the custom domain `s3astudio.in` and HTTPS. Check the mobile menu, game links, captions, gallery navigation and contact draft before publishing.
