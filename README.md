# Voltava Energy Systems — website

Marketing site for [voltava.in](https://voltava.in): smart BMS, EV charging electronics and ESS. Next.js 16 (static export), React 19, CSS Modules, framer-motion.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static export -> out/
```

Stop `npm run dev` before running `npm run build`: they share a font cache and a build started while the dev server runs can fail with `next/font/google queries have exactly one entry`.

## Deploy (Firebase Hosting)

Project `voltava-1` (see `.firebaserc`), serves `out/` (see `firebase.json`). voltava.in points at it.

```bash
npm run build
npx firebase-tools login          # once
npx firebase-tools deploy --only hosting
```

## Where things are

| Path | What |
|---|---|
| `src/app/` | routes: home, products (+ `[slug]`), solutions, industries, technology, about, careers, contact, blog |
| `src/components/sections/` | the 11 homepage sections (order set in `src/app/page.js`) |
| `src/components/ui/` | shared UI: Logo, Button, Reveal, PageHero, CtaBand, … |
| `src/data/` | all copy and product data (`site.js`, `home.js`, `pages.js`, `products.js`) |
| `public/media/` | AI concept renders and video, `hero/` holds transparent cutouts of the products |
| `DESIGN.md` | design system ("Daylight Volt"): tokens, type, motion, quality bar |

## Content notes

- Product images are AI-generated concept renders. Replace `public/media/products/*.webp` and re-cut `public/media/hero/*.webp` when real product photos exist.
- Numbers tagged **Target** on the home page are goals, not shipped figures. Product "compliance target" rows (AIS-156, CE, IEC 62619, UL 1973) are targets, not certifications.
- Fleet dashboard values are labelled "Illustrative data".
- Lead form posts to Web3Forms (public access key, in `src/app/contact/ContactForm.js`).
- Animations respect the OS "reduce motion" setting: on Windows turn on Settings > Accessibility > Visual effects > Animation effects.
