# MessMate Website

Production-ready, SEO-friendly, responsive landing page for **MessMate v1.3.0** (Android). Zero build step required.

## Live URLs
- **English:** `https://souravcse9.github.io/MessMate-App/`
- **Bangla (SEO):** `https://souravcse9.github.io/MessMate-App/bn/`
- **Privacy Policy:** `https://souravcse9.github.io/MessMate-App/privacy.html`

## Deployment
- **GitHub Pages:** In `SOURAVcse9/MessMate-App`, open **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / Folder: `/docs`**.
- **Vercel / Netlify / Cloudflare Pages:** Point root directory to `docs` with no build command and output directory `.`.

## What Is Included
- **`index.html` & `bn/index.html`** — Separate English and Bangla pages with bidirectional `hreflang` tags, Open Graph, Twitter Card, canonical URLs, and JSON-LD schema (`MobileApplication`, `VideoObject`, `FAQPage`).
- **`privacy.html`** — Privacy Policy with Bangla summary covering Supabase RLS, Google Gemini AI receipt scanning, on-device ML Kit OCR, Firebase FCM/Crashlytics, permissions, and 30-day account deletion.
- **`css/style.css`** — Responsive dark-emerald theme, `tabular-nums`, asymmetric bento grid with hover AI scan line, live meal rate calculator, architecture flow diagram, single-line mobile header, and `prefers-reduced-motion` support.
- **`js/app.js`** — Exact integer-poisha live meal rate calculator, interactive hero deck, 12-screen mouse/touch-draggable coverflow, chapter-synced video player, copy email fallback, and scroll reveals.
- **`js/background.js`** — HiDPI emerald canvas on desktop; stays static on mobile/coarse pointers for battery efficiency.
- **`assets/screenshots/`** — All 12 MessMate feature screens optimized as **WebP** (`0.60 MB` total, 74.5% smaller than PNG).
- **`assets/video/`** — `messmate-walkthrough.mp4` (`1920×1080`, `30 fps`, `4:22`, `22.50 MB`, Bangladeshi Bangla voiceover + ambient bed), `captions-bn.vtt`, and `poster.png`.
- **`assets/logo.svg`, `assets/logo.png`, `assets/og.png`** — Brand mark, favicons, and 1200×630 social share preview.
- **`robots.txt`, `sitemap.xml`, `llms.txt`** — Search engine and AI discovery files.
