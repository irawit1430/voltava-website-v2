# Voltava — "Daylight Volt" design system

Light-first redesign of voltava.in. Owner preference: **light theme over dark**. Dark is used only *inside* device
screens (dashboard, phone, the BMS hardware itself) so they pop against the light page.

Stack (do not add more): Next 16 static export · React 19 · CSS Modules · framer-motion · lucide-react ·
three + @react-three/fiber + @react-three/drei (3D only). No Tailwind, GSAP, Lenis, or UI kits.
Before using an unfamiliar Next API read the matching guide in `node_modules/next/dist/docs/` (see `AGENTS.md`).

## 1. Idea

> A precise, daylight engineering lab. The product — a matte-black Voltava BMS with a green core — sits on a clean
> white/mint canvas like studio product photography. Hairlines, mono readouts and section indexes give it the
> feel of an instrument panel. Everything moves gently and only when it should.

Signature moves (build these, they are what make it "cool"):
1. **Hero** — live 3D BMS (three.js) floating on a soft mint glow, orbited by glass HUD chips (SOC / Voltage / Temp),
   plus a CSS phone showing the mobile dashboard (brief: "Smart BMS + mobile dashboard").
2. **Exploded-view scroll** — sticky section; scrolling separates the BMS into layers (enclosure → power stage →
   control board → cell-sense) with captions that change per step.
3. **Cursor-spotlight bento** cards (green radial follows the pointer, hairline border lights up).
4. **Architecture diagram** — Cells → STM32 BMS → CAN → BLE → Cloud with animated current pulses.
5. **Fleet dashboard** — dark device-screen floating on the light page, live-ticking numbers, dot-matrix India map.
6. **Mono section indexes** — `01 / PRODUCT ECOSYSTEM` labels, corner ticks on frames, faint blueprint grid.
7. **Big lime CTA panel** and an oversized faint wordmark footer.

## 2. Tokens (defined once in `src/app/globals.css`, consumed everywhere via `var(--…)`)

Brand greens were sampled from the logo (leaf `#6fa827–#78ac2d`, deep `#1e5619`) and pushed to an electric lime.

| Token | Value | Use |
|---|---|---|
| `--bg` | `#F7F9F6` | page canvas (barely-green white) |
| `--bg-mint` | `#EDF5E8` | alternate section tint |
| `--surface` | `#FFFFFF` | cards |
| `--ink` | `#0A1410` | primary text, dark buttons |
| `--ink-2` | `#3A4A42` | body text |
| `--muted` | `#5F7066` | captions (4.97:1 on `--bg`; the original `#68786F` failed 4.5:1) |
| `--line` | `rgba(10,20,16,.09)` | hairlines |
| `--volt` | `#7CE82F` | electric lime — fills, glows, primary button |
| `--volt-soft` | `#DDF7C4` | chips, highlights |
| `--green` | `#2F7D14` | green **text/links** on light (contrast ≥4.5) |
| `--green-deep` | `#123D1A` | deep brand green |
| `--blue` | `#0B2A6F` | deep blue (charts, secondary series, ambient tint) |
| `--blue-soft` | `#E4ECFB` | blue tint surfaces |
| `--screen` | `#07120E` | dark device-screen background |
| `--warn` / `--danger` | `#F5A524` / `#E5484D` | telemetry states |

Shadows: layered, green-tinted, never grey-black: `0 1px 2px rgba(10,40,20,.06), 0 14px 40px -14px rgba(10,60,20,.18)`.
Radii: `--r-sm 10px · --r-md 16px · --r-lg 24px · --r-xl 32px · --r-pill 999px`.
Motion: `--ease: cubic-bezier(.16,1,.3,1)`; durations 200 / 450 / 800ms. Reveal = fade + 24px rise, `once: true`.

## 3. Type (via `next/font/google` in `layout.js`, self-hosted; **never** `@import` from Google in CSS)

| Role | Font | Notes |
|---|---|---|
| Display | Space Grotesk 500/600/700 | tracking `-0.035em`, `line-height .98–1.05`, sizes `clamp(3rem, 7.4vw, 7rem)` hero / `clamp(2.2rem,4.6vw,4rem)` h2 |
| Body | Inter 400/500/600 | 16–18px, `--ink-2` |
| Mono | JetBrains Mono 400/500 | section indexes, spec values, telemetry, chips; uppercase labels `.72rem` tracking `.14em` |

CSS variables: `--font-display`, `--font-body`, `--font-mono`.

## 4. Layout

Container `min(1280px, 100% - 48px)`; section padding `clamp(72px, 10vw, 140px)`; 12-col grid via CSS grid.
Section header pattern: mono index label → display h2 → 1–2 lines body (max-width 56ch). Cards: white, 1px `--line`,
radius 24, layered shadow, hover lift 4px + spotlight. Buttons are pills: **primary** lime fill + ink text + arrow chip;
**dark** ink fill + white text; **ghost** hairline. Nav = floating white pill (blur, hairline, soft shadow), collapses to
a full-screen menu <900px. Site-wide **floating WhatsApp button** (brief: mandatory).

## 5. Homepage (order fixed by the brief)

1 Hero · 2 Brand Introduction · 3 Product Ecosystem · 4 Industries Served · 5 Technology Stack · 6 Why Voltava ·
7 Engineering Capability · 8 Fleet Intelligence · 9 Product Roadmap · 10 Blogs & Insights · 11 Contact CTA · 12 Footer.
Pages: Home, Products (+6 detail), Solutions, Industries, Technology, About, Blog (+post), Careers, Contact, 404.

## 6. 3D rules

- One shared canvas wrapper (`src/components/three/`), `next/dynamic(..., { ssr:false })` **inside a client component**.
- No runtime network fetches for assets (no HDRI presets). Light with `<Lightformer>`/hemisphere lights; procedural geometry.
- `dpr={[1, 1.75]}`, pause (`frameloop="never"`/`"demand"`) when off-screen (IntersectionObserver) or tab hidden.
- Respect `prefers-reduced-motion` (static pose, no auto-rotate) and no-WebGL (render the static fallback image/SVG).
- Mobile (<768px): lower segment counts, no pointer parallax, exploded view becomes a step list over a static pose.

## 7. Media

AI-generated product renders live in `public/media/` (white/light seamless studio background, blended with
`mix-blend-mode: multiply` on light cards). Every consumer must render acceptably if a file is missing (CSS/SVG fallback).
Videos: muted, loop, `playsInline`, `preload="none"` + poster, honour reduced-motion, ≤ ~4 MB.

## 8. Quality bar (non-negotiable)

- a11y: semantic landmarks, one `h1`/page, visible `:focus-visible` ring, skip link, contrast ≥ 4.5:1, alt text,
  tab-able controls, `aria-label`s on icon buttons, motion respects `prefers-reduced-motion`.
- Responsive: verified at 375 / 768 / 1280 / 1536. No horizontal scroll. Touch targets ≥ 44px.
- Perf: images sized (`width`/`height`), 3D lazy after first paint, no layout shift, no blocking third-party CSS.
- Content: keep existing facts (contact, specs, product data). Numbers that are marketing claims
  (units deployed, patents, partners) are **illustrative** — keep them as they are on the live site but do not invent new ones.
  Dashboard/fleet visuals must be labelled "Illustrative data".
- Contact facts: phone `+91 92176 67723` (`tel:+919217667723`), `gaurav@voltava.in`, Delhi NCR, India 110070,
  WhatsApp `https://wa.me/919217667723`. Lead form posts to Web3Forms (existing key in `contact/page.js` — keep it).
- Code style: match the repo — CSS Modules per component, `"use client"` only where needed, small files, light comments.
