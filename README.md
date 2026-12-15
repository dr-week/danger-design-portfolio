# Danger.Labs — Creative Studio Portfolio

> Motion, brand identity, 3D/VFX, and AI automation studio by **Dishant Naik** (Goa, India).

**Live Site:** [https://dr-week.github.io/danger-design-portfolio/](https://dr-week.github.io/danger-design-portfolio/)

---

## Tech Stack

- **Framework:** Next.js 15.5 (App Router, `output: 'export'`, `basePath: '/danger-design-portfolio'` in production)
- **Runtime & Types:** React 19, TypeScript 5.7
- **Styling:** Tailwind CSS 4 + modular CSS (`fluid.css`, `brand.css`, `phone-mockup.css`, `reel-dock.css`, `work-deck.css`)
- **Motion & 3D:** Framer Motion 12, Lenis Smooth Scroll, Three.js (`DesktopCanvasGate` loads WebGL only on desktop `pointer: fine`)
- **Audio:** Zero-dependency Web Audio API SFX (`src/utils/audio.ts`)
- **Hosting:** GitHub Pages via `.github/workflows/deploy.yml` (`./out`)

---

## Key Features & Architecture

1. **Hero 3D Phone & Reel Stage (`/`)**
   - 3D 9:16 iPhone mockup (`PhoneMockup.tsx`) powered by a single persistent `YT.Player` (`useYoutubePlayer.ts`) with instant thumbnail underlay and automatic `onError` skipping for restricted videos.
   - 48 `@DishantNaik` Shorts (`src/config/videoData.ts`) shuffled client-side on every refresh with a `sessionStorage` no-repeat guard (`src/utils/shuffleReels.ts`).
   - Android-optimized: horizontal swipe (`touch-action: pan-y`), tap-to-play fallback, `DesktopCanvasGate` skipping Three.js on mobile, and `document.hidden` pause.
2. **Featured Work Edge-Pop Deck & `/work` Archive**
   - `CARD_POOL` (`src/data/cardPool.ts`) + zero-duplicate `cardDealer.ts` dealing 4 cards on mount and popping unseen cards on outer-card hover (`600ms` cooldown) or mobile `<` / `>` controls.
   - Normalized category filters (`ALL`, `BRANDING`, `CAMPAIGNS`, `PRINT`, `AI AUTOMATION`) and dedicated `/work` gallery (`WorkArchiveGrid.tsx`) + `/work/[slug]` detail routes.
3. **3 Core Services, Live Projects & Contact**
   - `ServicesPillars.tsx` (Video & Motion, Brand & Creative, Web & AI Automation), `LiveProductsSection.tsx`, `InstagramConnectCard.tsx` (`@danger.labs` QR), and `ContactSection.tsx`.
   - Additional routes: `/culture`, `/spatial`, `/systems`, `/cv`, `/lab`, `/news`.

---

## Strict Engineering Guardrails

- **150-LOC Cap:** Every source file in `src/` and `tests/` must stay `<= 150` lines of code.
- **GitHub Pages `basePath`:** All local static assets use `withBasePath()` (`src/utils/path.ts`).
- **Human-First Copy:** Clear, client-friendly copy enforced by `tests/unit.test.mjs` and `AGENTS.md`.
- **Docs-as-Code:** `/docs/CONTEXT.md`, `/docs/ARCHITECTURE.md`, `/docs/CHANGELOG.md`, and `/docs/DECISIONS.md` ship in sync with code changes.

---

## Local Development & Verification

```bash
# Install dependencies
npm install

# Run local dev server
npm run dev

# Run unit tests (title length, service pillars, basePath, copy rules)
npm test

# Type-check and build static export (./out)
npx tsc --noEmit && npm run build
```

### Scripts
- `npm run dev` — Start Next.js dev server
- `npm run build` — Build static export into `./out`
- `npm test` — Run Node test runner (`tests/unit.test.mjs`)
- `npm run lint` — Run ESLint
- `npm run sync-videos` / `npm run sync-assets` — Sync media assets

---

## Repository Structure

```text
danger-design-portfolio/
├── .github/workflows/        # ci.yml (PR/push checks) & deploy.yml (GitHub Pages)
├── docs/                     # CONTEXT.md, ARCHITECTURE.md, CHANGELOG.md, DECISIONS.md
├── public/                   # Compressed .webp portfolio assets, logo.png, QR, /videos
├── src/
│   ├── app/                  # App Router pages (/, /work, /culture, /spatial, /systems, /cv, /lab, /news)
│   ├── components/           # Modular UI, hero/, hud/, work/, sections/ (all <= 150 LOC)
│   ├── config/               # videoData.ts, portfolio.ts, services.ts, profile.ts, liveSites.ts
│   ├── data/                 # cardPool.ts, cvData.ts, instagram-posts.ts
│   ├── hooks/                # useYoutubePlayer.ts, useDeviceMode.ts
│   └── utils/                # cardDealer.ts, shuffleReels.ts, deckUtils.ts, audio.ts, path.ts
├── tests/unit.test.mjs       # Guardrail unit tests
└── AGENTS.md                 # AI & engineering rules
```
