# MessMate Landing Page

Static landing page for **MessMate v1.3.0** (Android). No build step required.

## Live URL (GitHub Pages)
- `https://souravcse9.github.io/MessMate-App/`
- Enable in GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / Folder: `/docs`**.

## Local Preview
Open `index.html` or serve locally:
```powershell
python -m http.server 8080
```
Then visit `http://localhost:8080`.

## Assets
- **Logo:** `assets/logo.svg` and `assets/logo.png` (from `MessMate-App/assets/`)
- **Screenshots:** Fictional demo mess PNG screenshots (`01-dashboard.png`–`05-more.png`, 780×1688)
- **Open Graph image:** `assets/og.png` (1200×630)
- **Demo video:** Place `messmate-demo.mp4` inside `assets/video/` when recorded and replace the `#preview` card in `index.html` with a `<video>` tag.
