# S3A Studio — Official Website (`https://s3astudio.in/`)

Static, mobile-first multi-page website for **S3A Studio**—an independent game studio focused on creating, owning, publishing, and promoting only its own original mobile games through our official Google Play Console and Apple App Store Connect developer accounts and `https://s3astudio.in`. Built with pure **HTML5, CSS3, and Vanilla JavaScript** for zero-cost hosting on **GitHub Pages** using the **Slate & Signal (v7)** design system and the **3D Metallic S3A Studio Badge** identity.

---

## Brand & Logo Asset Suite (`assets/images/brand/`)

- **Active Website Badge (Header & Footer):** `s3a-logo-badge.png` (`192×192` Retina transparent-corner PNG)
- **High-Res 3D Metallic Badge Exports:** `s3a-mark-badge-512.png`, `s3a-mark-badge-1024.png`, `s3a-logo-stacked-1024.png`, `s3a-logo-primary-1200x320.png`
- **Favicons & Social Share:** `favicon.ico`, `assets/images/favicon-32x32.png`, `assets/images/favicon-48x48.png`, `assets/images/apple-touch-icon.png`, `assets/images/og-cover.png` (`1200×630`)
- **Vector Reference SVGs:** Preserved in `assets/images/brand/` for print or monochrome use.

---

## Owner Review & Pre-Store-Launch Checklist

1. **`app-ads.txt` (Root, 0 Bytes):** `app-ads.txt` sits at the repository root alongside `index.html` and `CNAME` so GitHub Pages serves it at `https://s3astudio.in/app-ads.txt`. It is intentionally **0 bytes (completely empty)**. Add verified ad-network publisher lines yourself once your ad accounts are active.
2. **Contact Email (`assets/js/site-config.js`):** Configured as `gamestoplayfreefun@gmail.com`. Updating `contactEmail` here updates the Contact page, Footer, Privacy Policy, and Terms of Use automatically across all nine pages.
3. **Cache Busting (`?v=7`):** All HTML pages load `style.css?v=7`, JS files, favicons, OG cover, and the new badge logo with `?v=7` so GitHub Pages visitors immediately receive the updated logo, animations, and email without stale browser cache.
4. **Minimal Animations:** Pure CSS3 + progressive `IntersectionObserver` scroll reveals and subtle hover micro-interactions with full `@media (prefers-reduced-motion: reduce)` support and zero external libraries.
5. **Legal Pages (`privacy-policy.html`, `terms.html`):** Currently cover the static informational website at `s3astudio.in`. Before submitting *Number Overdrive* to Google Play or the Apple App Store, add disclosures for any confirmed third-party SDKs/ad networks, target age audience, and optional in-app purchase terms.
6. **Number Overdrive Media & Store Links:** Replace the landscape SVG concept previews with final Unity gameplay captures and replace `Coming Soon` store buttons with live Google Play and Apple App Store URLs upon release.

---

## GitHub Pages Deployment (`s3astudio.in`)

1. Replace the files in your `s3astudio.in` GitHub Pages repository (`main` branch) with the contents of `s3astudio-website/`, keeping `index.html`, `CNAME` (`s3astudio.in`), and `app-ads.txt` at the repository root.
2. Confirm **Settings → Pages** deploys from `main` / `/ (root)` with custom domain `s3astudio.in` and **Enforce HTTPS** checked.
