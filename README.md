# DesignPhoenix

Marketing website for DesignPhoenix, a 1:1 creative arts and AVGC academy. Built with
TanStack Start (React 19, Vite) and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000.

## Scripts

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the dev server on port 3000    |
| `npm run build`   | Production build (output in `dist/`) |
| `npm run preview` | Serve the production build locally   |
| `npm run deploy`  | Build and deploy to Cloudflare       |
| `npm run lint`    | Run ESLint                           |
| `npm run format`  | Format the codebase with Prettier    |

## Project layout

- `src/routes/` — pages (file-based routing; `__root.tsx` is the app shell)
- `src/components/site/` — shared site components (nav, footer, hero video, UI primitives)
- `src/lib/site-data.ts` — all course, portfolio, testimonial and contact content
- `src/styles.css` — theme tokens (colors, fonts) and global styles
- `public/videos/hero/` — background clips for the home hero
- `public/downloads/syllabus/` — downloadable syllabus PDFs

## Syllabus PDFs

The PDFs are printed from the `/syllabus/<slug>` pages. After changing course content, start the
dev server and regenerate them:

```bash
npm i -D playwright
node scripts/build-syllabus-pdfs.mjs
```

## Deploying

`npm run build` saves every page as an HTML file in `dist/client`, so any web host can serve the
site. No server is needed.

- **Vercel, Cloudflare Workers, Netlify:** connect the GitHub repository. The settings are already in
  `vercel.json`, `wrangler.jsonc` and `netlify.toml`. Cloudflare also asks for a build command
  (`npm run build`) and a deploy command (`npx wrangler deploy`).
- **Hostinger, cPanel and similar:** run `npm run build`, then upload everything inside
  `dist/client`, including the hidden `.htaccess` file, to the top folder of the domain (usually
  `public_html`).

After changing the domain, update `SITE_URL` in `src/lib/studio.ts`.

Features that need a server, such as logins or payments, won't work with this setup on their own.

## Media credits

- Hero animation clip: _Big Buck Bunny_ © Blender Foundation (peach.blender.org), CC BY 3.0
- Hero VFX, editing and designing clips: Pexels (free license)
