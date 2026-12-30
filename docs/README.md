# MessMate Website

Production-ready, SEO-friendly, responsive landing page for **MessMate v1.3.0** (Android). Zero build step required.

## Live URL & Deployment
- **Target URL:** `https://souravcse9.github.io/MessMate-App/`
- **GitHub Pages:** In `SOURAVcse9/MessMate-App`, open **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / Folder: `/docs`**.
- **Vercel / Netlify / Cloudflare Pages:** Point the root directory to `docs` with no build command and output directory `.`.

## What Is Included
- **`index.html`** — Bilingual English / বাংলা page with Open Graph, Twitter Card, canonical URL, `MobileApplication`, `VideoObject`, and `FAQPage` JSON-LD schema.
- **`css/style.css`** — Responsive dark-emerald styling, 3D fanned hero deck, 3D coverflow carousel, scroll reveals, and `prefers-reduced-motion` support.
- **`js/app.js`** — Language switcher (persisted in `localStorage`), interactive hero deck, 12-screen coverflow with swipe/auto-slide/lightbox, chapter-synced video player, copy email fallback, and scroll progress bar.
- **`js/background.js`** — HiDPI-aware animated emerald ambient canvas that pauses when the tab is hidden.
- **`assets/logo.svg` & `assets/logo.png`** — Official MessMate brand mark and favicons.
- **`assets/og.png`** — 1200×630 social share preview image.
- **`assets/screenshots/`** — All 12 MessMate feature & page screens (`01-dashboard.png`–`12-security-bangla.png`). Privacy-safe placeholder names are used inside the UI captures.
- **`assets/video/messmate-walkthrough.mp4`** — 1920×1080 Full HD (30 fps, H.264 + AAC) walkthrough video with Bangladeshi Bangla voiceover and burned-in subtitles.
- **`assets/video/captions-bn.vtt`** — WebVTT Bangla caption track for accessibility and search indexing.
- **`assets/video/poster.png`** — 1280×720 video poster frame.
- **`robots.txt`, `sitemap.xml`, `llms.txt`** — Search engine and AI discovery files.

## Local Preview
Serve locally with HTTP byte-range support (for instant video seeking):
```powershell
python -m http.server 8080
```
For full `206 Partial Content` seeking locally, use `npx serve .` or deploy directly to GitHub Pages / Vercel.
