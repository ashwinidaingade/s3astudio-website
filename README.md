# S3A Studio — Official Website (`https://s3astudio.in/`)

Static, mobile-first multi-page website for **S3A Studio**—an independent game studio focused on creating, owning, publishing, and promoting only its own original mobile games through our official Google Play Console and Apple App Store Connect developer accounts and `https://s3astudio.in`. Built with pure **HTML5, CSS3, and Vanilla JavaScript** for zero-cost hosting on **GitHub Pages** using the **Slate & Signal** brand system and **Concept 1 Geometric S3A Monogram**.

---

## Brand & Logo Asset Suite (`assets/images/brand/`)

- **Primary Horizontal Logo:** `s3a-logo-primary-dark.svg`, `s3a-logo-primary-light.svg`, `s3a-logo-primary-1200x320.png`
- **Stacked Logo:** `s3a-logo-stacked-dark.svg`, `s3a-logo-stacked-light.svg`, `s3a-logo-stacked-1024.png`
- **Symbol-Only Monogram:** `s3a-mark-dark.svg`, `s3a-mark-light.svg`, `s3a-mark-transparent-512.png`, `s3a-mark-badge-512.png`, `s3a-mark-badge-1024.png`
- **Monochrome Variants:** `s3a-mark-mono-white.svg`, `s3a-mark-mono-dark.svg`, `s3a-logo-primary-mono-white.svg`, `s3a-logo-primary-mono-dark.svg`
- **Favicons & Social Share:** `favicon.ico`, `assets/images/favicon.svg`, `assets/images/favicon-32x32.png`, `assets/images/favicon-48x48.png`, `assets/images/apple-touch-icon.png`, `assets/images/og-cover.png` (`1200x630`)

---

## Owner Review & Pre-Store-Launch Checklist

All internal developer notes have been kept out of public HTML pages and consolidated here for your reference:

1. **`app-ads.txt` (Root, Currently 0 Bytes):** `app-ads.txt` sits in the repository root alongside `index.html` and `CNAME` so GitHub Pages serves it at `https://s3astudio.in/app-ads.txt`. It is intentionally **0 bytes (completely empty)**. Add your verified ad-network publisher lines yourself once your ad accounts are active.
2. **Contact Email (`assets/js/site-config.js`):** Currently configured as `games2playfreefun@gmail.com`. Updating `contactEmail` in `assets/js/site-config.js` automatically updates the Contact page, Footer, Privacy Policy, and Terms of Use across all nine pages.
3. **Privacy Policy (`privacy-policy.html`):** Currently covers the static informational website at `s3astudio.in` without inventing legal registrations or SDKs. Before submitting *Number Overdrive* to Google Play or the Apple App Store, review Sections 1, 5, and 8 and add disclosures for any confirmed third-party SDKs (such as ad mediation or analytics) and your target audience age settings.
4. **Terms of Use (`terms.html`):** Currently covers the informational website at `s3astudio.in` with zero unverified corporate or trademark claims. Before publishing games with optional in-app purchases or store-specific requirements, review Sections 2, 6, and 8.
5. **Number Overdrive Media (`assets/images/number-overdrive/` & `games/number-overdrive.html`):** Replace the 16:9 landscape SVG concept placeholders with final Unity landscape gameplay screenshots and embed your official trailer once recorded.
6. **Store Links (`index.html`, `games/number-overdrive.html`):** Replace the `Coming Soon` Google Play and Apple App Store buttons with live store URLs once *Number Overdrive* is published.

---

## GitHub Pages Deployment (`s3astudio.in`)

1. Push all files from this folder to the root of your existing `s3astudio.in` GitHub Pages repository (`main` branch), keeping `index.html`, `CNAME` (`s3astudio.in`), and `app-ads.txt` at the repository root.
2. Confirm **Settings → Pages** is set to deploy from `main` / `/ (root)` with custom domain `s3astudio.in` and **Enforce HTTPS** checked.
3. Verify `https://s3astudio.in/`, `https://s3astudio.in/app-ads.txt`, `https://s3astudio.in/games/number-overdrive.html`, and a test broken URL (for `404.html`).
4. Keep this repository separate from your Unity game project repository.
