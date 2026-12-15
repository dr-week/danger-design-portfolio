# Project Context

- **Repository:** `github.com/dr-week/danger-design-portfolio`
- **Live URL:** `https://dr-week.github.io/danger-design-portfolio/`
- **Tech Stack:** Next.js 15.5 (App Router, `output: 'export'`, `trailingSlash: true`, `basePath: '/danger-design-portfolio'` in GitHub Actions), React 19, TypeScript 5.7, Tailwind CSS 4, Three.js / `@react-three/fiber`, Framer Motion, Lenis.
- **Deployment:** GitHub Actions (`.github/workflows/deploy.yml`) builds `./out` and deploys to GitHub Pages on push to `main`.

## Completed Work
- Configured static export (`output: 'export'`) and fixed GitHub Pages artifact path (`./out`).
- Applied WebGL/canvas performance optimizations (`GlobalCanvas.tsx`, `AsciiMatrixBackground.tsx`, `Hero3D.tsx`).
- Added `public/qr-danger-labs.svg` and `InstagramConnectCard.tsx` (`@danger.labs` QR + Follow + `7559121720`).
- Extracted `public/logo.png` (transparent background) and wired into `Navbar.tsx`.
- Extracted Dishant Naik's CV PDF into `src/config/profile.ts` and `src/config/socials.ts`.
- Upgraded Hero 3D Phone Mockup with persistent `YT.Player`, random initial/auto-advance reels, and 3-slot scroll-fade reel dock.
- Upgraded Featured Work to a Random Edge-Pop Card Deck (`src/data/cardPool.ts`, `src/utils/cardDealer.ts`, `WorkDeck.tsx`) with zero-duplicate dealing, 600ms edge-card hover pop, `BRANDING`/`CAMPAIGNS`/`PRINT`/`AI AUTOMATION` filters, and dedicated `/work` archive page (`WorkArchiveGrid.tsx`).

## In-Progress / Next Step
- **Status:** Clean & deployed on `main`; all source files strictly `<= 150` LOC.
