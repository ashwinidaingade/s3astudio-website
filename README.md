# S3A Studio — Official Website (`https://s3astudio.in/`)

Static, lightweight, mobile-first multi-page website for **S3A Studio**, built with pure **HTML5, CSS3, and Vanilla JavaScript** for zero-cost hosting on **GitHub Pages**.

Keep this repository completely separate from your Unity game project repository.

---

## Before Initial Public Launch

1. **Contact Email (Required):** Open `assets/js/site-config.js` and replace `YOUR_GMAIL_ADDRESS_HERE` with your Gmail address. Every page (Contact, Footer, Privacy Policy, and Terms of Use) reads from this single setting automatically.
2. **Optional Social Links:** Leave `socials` empty in `assets/js/site-config.js` until official accounts are active.

## Before Game Release (*Number Overdrive*)

1. **Game Privacy & Terms:** Publish game-specific privacy disclosures (confirmed SDKs, analytics, ads, and data practices) and any game-specific terms before store submission.
2. **Artwork & Trailer:** Replace the concept SVGs inside `assets/images/number-overdrive/` with final Unity key art and landscape gameplay captures, and add your trailer embed in `games/number-overdrive.html`.
3. **Store Links:** Replace the `Coming Soon` buttons in `index.html` and `games/number-overdrive.html` with official Google Play and Apple App Store URLs once live.
4. **`app-ads.txt`:** Keep `app-ads.txt` commented out until you have active ad-network accounts and verified publisher IDs.

---

## Adding Future Games

Open `assets/js/games-data.js` and add a new object to the `window.S3A_GAMES` array, then create a matching detail page inside `games/`. `games.html` renders the updated catalog automatically.

---

## GitHub Pages + GoDaddy India Deployment (`s3astudio.in`)

### Step 1: Create a Dedicated GitHub Repository
1. Create a new **public** GitHub repository (for example, `s3astudio-website`).
2. Extract all files from this project into the repository root so `index.html` and `CNAME` sit at the top level.
3. Commit and push to the `main` branch.

### Step 2: Enable GitHub Pages
1. Open your repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**, choose **`main`** and **`/ (root)`**, and click **Save**.
3. Under **Custom domain**, enter `s3astudio.in` and click **Save** (this matches the included `CNAME` file).

### Step 3: Configure GoDaddy India DNS
1. Wait until `s3astudio.in` shows **Active** in GoDaddy Domain Portfolio.
2. Open **DNS Management** for `s3astudio.in` in GoDaddy.
3. Delete any default parked `A` record pointing to GoDaddy's parking IP.
4. Add GitHub Pages' four official apex **`A` records** (`Name/Host: @`, `TTL: Default`):
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
5. *(Optional)* Add a `CNAME` record with `Name/Host: www` pointing to `<your-github-username>.github.io` so `www.s3astudio.in` redirects to `https://s3astudio.in/`.

### Step 4: Enforce HTTPS
1. Return to GitHub **Settings → Pages** after DNS propagates.
2. Check **Enforce HTTPS**.
3. Verify `https://s3astudio.in/`, `https://s3astudio.in/games/number-overdrive.html`, and a test broken URL (to confirm `404.html` renders with styles).
