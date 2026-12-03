# Ankita Gorain — personal site

Live at https://ankita.suvo-uio.workers.dev (Cloudflare Worker `ankita`).

A scroll-story portfolio site for Ankita Gorain, built from the
Glyph Fan Motion template (React + Vite + Tailwind CSS v4, MIT).
Pixel icons turn into the headline letters, art cards scatter and fan
out, a device chip grows into a sky you dive into, then a sentence
slides past on black and social cards fly up.

Personalised from the template: name and headline are
`Ankita Gorain`, title is `Ankita Gorain`, and Say hello / Contact
open `mailto:suvo.uio@gmail.com`.
Card / device / icon artwork is served from the template author's
host (`kedhar-components.pages.dev/glyph-fan-motion-template/`).

This replaces the earlier Next.js cloud-shader site (kept in git
history) — the old version wasn't working, so this template is the
live site now.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Deploy

Static site on Cloudflare Workers (Worker name `ankita`,
`wrangler.jsonc` serves `./dist` as assets):

```bash
npm run build
wrangler deploy
```

Wrangler auth uses the vault Cloudflare token via an `hsurr:`
surrogate as `CLOUDFLARE_API_TOKEN` (see the Cloudflare connector
doc) — never paste the real token anywhere.
