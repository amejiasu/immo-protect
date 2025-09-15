Deploying Immo‑Protect (Vite + React)

Prerequisites

- Node.js 18+ and npm
- GitHub account (or GitLab/Bitbucket)
- Optional: Vercel or Netlify account

Local commands

- Install: `npm install`
- Dev: `npm run dev`
- Build: `npm run build` → outputs `dist/`
- Preview prod build: `npm run preview`

Option A — Vercel (recommended)

1) Create a repository on GitHub (e.g. immo-protect)
2) In the project folder run:

```
git init
git add -A
git commit -m "immo-protect prototype"
git branch -M main
git remote add origin https://github.com/<USER>/<REPO>.git
git push -u origin main
```

3) Go to https://vercel.com → Add New → Project → Import your repo
4) Settings

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`

5) Deploy. Every push to `main` redeploys automatically.

Option B — Netlify

1) https://app.netlify.com → Add new site → Import from Git
2) Build command: `npm run build`
3) Publish directory: `dist`
4) Deploy. Or drag-and-drop the `dist/` folder into Netlify Deploys.

Option C — GitHub Pages

1) If deploying to `https://USER.github.io/REPO`, set the base in `vite.config.ts`:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/REPO/' // replace with your repository name
})
```

2) Install and configure gh-pages

```
npm i -D gh-pages
```

Add scripts to `package.json`:

```
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

3) Deploy: `npm run deploy`

Notes

- Static assets are under `public/assets` (logo, door, tree).
- Maps and geocoding use OpenStreetMap (no keys required). For heavy traffic, proxy calls via your backend.

