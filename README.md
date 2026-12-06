# S3A Studio — Official Website (`https://s3astudio.in/`)

Static, mobile-first multi-page website for **S3A Studio**—an independent game studio focused on creating, owning, publishing, and promoting only its own original mobile games through our official Google Play Console and Apple App Store Connect developer accounts and `https://s3astudio.in`. Built with pure **HTML5, CSS3, and Vanilla JavaScript** for zero-cost hosting on **GitHub Pages** using the architectural **Slate & Signal (v6)** design system and **Concept 1 Geometric S3A Monogram**.

---

## Brand & Logo Asset Suite (`assets/images/brand/`)

- **Primary Horizontal Logo:** `s3a-logo-primary-dark.svg`, `s3a-logo-primary-light.svg`, `s3a-logo-primary-1200x320.png`
- **Stacked Logo:** `s3a-logo-stacked-dark.svg`, `s3a-logo-stacked-light.svg`, `s3a-logo-stacked-1024.png`
- **Symbol-Only Monogram:** `s3a-mark-dark.svg`, `s3a-mark-light.svg`, `s3a-mark-transparent-512.png`, `s3a-mark-badge-512.png`, `s3a-mark-badge-1024.png`
- **Monochrome Variants:** `s3a-mark-mono-white.svg`, `s3a-mark-mono-dark.svg`, `s3a-logo-primary-mono-white.svg`, `s3a-logo-primary-mono-dark.svg`
- **Favicons & Social Share:** `favicon.ico`, `assets/images/favicon.svg`, `assets/images/favicon-32x32.png`, `assets/images/favicon-48x48.png`, `assets/images/apple-touch-icon.png`, `assets/images/og-cover.png` (`1200x630`)

---

## Owner Review & Pre-Store-Launch Checklist

1. **`app-ads.txt` (Root, 0 Bytes):** `app-ads.txt` sits at the repository root alongside `index.html` and `CNAME` so GitHub Pages serves it at `https://s3astudio.in/app-ads.txt`. It is intentionally **0 bytes (completely empty)**. Add verified ad-network publisher lines yourself once your ad accounts are active.
2. **Contact Email (`assets/js/site-config.js`):** Currently configured as `games2playfreefun@gmail.com`. Updating `contactEmail` here updates the Contact page, Footer, Privacy Policy, and Terms of Use automatically.
3. **Cache Busting (`?v=6`):** All HTML pages load `style.css?v=6` and JS files with `?v=6` so GitHub Pages visitors immediately receive the v6 redesign without stale browser caches. Increment `?v=7` on future CSS/JS updates.
4. **Legal Pages (`privacy-policy.html`, `terms.html`):** Currently cover the static informational website at `s3astudio.in`. Before submitting *Number Overdrive* to Google Play or the Apple App Store, add disclosures for any confirmed third-party SDKs/ad networks, target age audience, and optional in-app purchase terms.
5. **Number Overdrive Media (`assets/images/number-overdrive/` & `games/number-overdrive.html`):** Replace the 16:9 landscape SVG concept previews with actual Unity landscape gameplay captures and embed your official trailer once recorded.
6. **Store Links (`index.html`, `games/number-overdrive.html`):** Replace the `Coming Soon` Google Play and Apple App Store buttons with live store URLs once *Number Overdrive* is published.

---

## GitHub Pages Deployment (`s3astudio.in`)

1. Replace the files in your existing `s3astudio.in` GitHub Pages repository (`main` branch) with the contents of `s3astudio-website/`, keeping `index.html`, `CNAME` (`s3astudio.in`), and `app-ads.txt` at the repository root.
2. Confirm **Settings → Pages** deploys from `main` / `/ (root)` with custom domain `s3astudio.in` and **Enforce HTTPS** checked.
3. Verify `https://s3astudio.in/`, `https://s3astudio.in/app-ads.txt`, `https://s3astudio.in/games/number-overdrive.html`, and a test broken URL (for `404.html`).
