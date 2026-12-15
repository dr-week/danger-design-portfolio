# Changelog

## 2026-12-15
- **feat(hero,video):** Added `getRandomReelIndex` in `videoData.ts` so `Hero3D.tsx` and `PhoneMockup.tsx` load a random YouTube reel on every fresh start/refresh (hydration-safe) and auto-advance to a random non-repeating reel.
- **perf,feat(hero,video):** Replaced YouTube iframe remounting with a single persistent `YT.Player` hook (`useYoutubePlayer.ts`) using `youtube-nocookie.com`, `loadVideoById`, `prev`/`next` thumbnail prefetching, `preconnect` hints in `layout.tsx`, and an instant poster underlay in `PhoneScreen.tsx` + `PhoneMockup.tsx` to eliminate black-screen switch delays.
- **feat(hero,ui):** Upgraded `FloatingReelCards.tsx` + `reel-dock.css` to a 3-slot sliding window across all 6 `REEL_VIDEOS` (titles `<= 18` chars in `videoData.ts`) with vertical `mask-image` fade, `rotateY(-10deg)` perspective, deep layered shadows, and active orange glow; added grounded elliptical phone shadow, warm radial bezel rim (`Hero3D.tsx`), CTA inner highlight/underglow, and `backdrop-blur-md` pills (`HeroLeft.tsx`).

## 2026-12-14
- **feat(hero,logo):** Elevated `BrandLogo3D` into a prominent `48px` 3D animated emblem badge above the Hero headline in `HeroLeft.tsx` (71 LOC) with orange-gradient halo and soothing CTA click SFX.
- **feat,perf(video,audio):** Added zero-lag native HTML5 `<video>` playback (`localSrc: /videos/reel-01.mp4`) in `PhoneMockup.tsx` (145 LOC), `PhoneScreen.tsx` (62 LOC), `PhoneControls.tsx` (56 LOC), & `videoData.ts`, and refined `audio.ts` (119 LOC) with soothing sine-based click, swipe, and card-select SFX.
- **feat(work,projects):** Added `LiveProductsSection.tsx` (63 LOC) + `src/config/liveSites.ts` (40 LOC) linking real `dr-week` GitHub Pages sites (`Zuari Framework`, `Goa Exam Prep`, `RETRO-MIX`, `Agent-DCODE`) and added mobile center-snap active detection to `WorkSection.tsx` (115 LOC).
- **feat(brand,logo):** Recolored `public/logo.png` flame to Danger Labs Orange Gradient (`#FF4D00` → `#FFA000`) with crisp white skull on 100% transparent background; created `BrandLogo3D.tsx` (18 LOC) with 3D perspective float animation in `brand.css` and replaced the Hero `★` star and Navbar icon.
- **fix,perf(scroll):** Flipped scroll-velocity skew direction (`[4.5, -4.5]`) in `KineticSkewWrapper.tsx` (60 LOC) with smoother spring physics on desktop and disabled skew/audio on Android touch devices (`pointer: coarse`) to eliminate swipe jitter.
- **fix,docs(copy,rules):** Removed all robotic jargon and fake telemetry across `HeroLeft.tsx`, `Navbar.tsx`, `ViewportFrame.tsx`, `BottomTicker.tsx`, `WorkSection.tsx`, `ServicesPillars.tsx`, `InstagramConnectCard.tsx`, and `ContactFields.tsx`; added strict Copy & Content Rules to `AGENTS.md`, `ADR-003` to `docs/DECISIONS.md`, and an automated regression test in `tests/unit.test.mjs`.
- **feat(adaptive):** Added Adaptive Device Experience System (`src/components/ui/AdaptiveText.tsx` 12 LOC, `src/hooks/useDeviceMode.ts` 17 LOC) reducing mobile copy & hiding non-essential desktop telemetry/pills on `< 768px` across `HeroLeft.tsx`, `WorkSection.tsx`, `ContactSection.tsx`, `InstagramConnectCard.tsx`, and `ServicesPillars.tsx`.
- **feat(hero,work):** Upgraded Hero to HUD-framed Creative Engineering Lab (`Navbar.tsx` 110 LOC, `ViewportFrame.tsx` 36 LOC, `HeroLeft.tsx` 78 LOC, `StageOrnaments.tsx` 57 LOC, `BottomTicker.tsx` 34 LOC, `Hero3D.tsx` 59 LOC) and replaced swipe carousel with Restrained Matte-Dark Featured Work Fanned Card Deck (`WorkSection.tsx` 90 LOC, `WorkCard.tsx` 81 LOC, `WorkModal.tsx` 81 LOC, `work-deck.css` 65 LOC).
- **refactor(cv):** Split `cv/page.tsx` (694 LOC) into `cvData.ts` (31 LOC), `CvHeader.tsx` (70 LOC), `CvSkills.tsx` (59 LOC), `CvExperience.tsx` (30 LOC), and `cv/page.tsx` (47 LOC).
- **refactor(contact):** Split `ContactSection.tsx` (167 LOC) into `ContactSection.tsx` (94 LOC) + `ContactFields.tsx` (95 LOC).
- **refactor(nav):** Split `Navbar.tsx` (180 LOC) into `Navbar.tsx` (110 LOC) + `MobileMenu.tsx` (65 LOC).
- **feat(responsive):** Added `src/styles/fluid.css` (27 LOC) with CSS `clamp()` formulas (`--fluid-h1`, `--fluid-h2`, `--fluid-body`, `--fluid-pad-x`, `--fluid-pad-y`) imported in `globals.css` for smooth scaling from 320px mobile to 1440px+ desktop.
- **feat(work):** Converted `WorkSection.tsx` (109 LOC) to a Tinder-style swipeable full-image (`object-contain`) card stack with touch drag/swipe and `44×44px` arrows.
- **fix,perf(hero,nav):** Tightened `Hero3D.tsx` (68 LOC) for mobile with Danger Labs logo and 1-line summary; wrapped `logo.png` (`Navbar.tsx`) and `qr-danger-labs.svg` (`InstagramConnectCard.tsx`, 81 LOC) with `basePath`.
- **refactor(work):** Replaced 14 `SYSTEM_XX` boxes in `WorkSection.tsx` (87 LOC) with a clean, mobile-first 4-card **Featured Projects** showcase.
- **feat(hero):** Enabled muted YouTube Shorts autoplay (`autoplay=1&mute=1`) and 12s auto-scroll carousel in `PhoneMockup.tsx` (115 LOC).
- **refactor,feat(portfolio):** Split `portfolio.ts` (262 LOC) into `portfolioTypes.ts` (19 LOC), `projectsPart1.ts` (125 LOC), `projectsPart2.ts` (123 LOC), and `portfolio.ts` (6 LOC); added `src/utils/path.ts` (`withBasePath`, 8 LOC) and compressed Drive portfolio assets (`public/portfolio/work-01..04.webp`, < 150KB each).
- **feat(media):** Added `src/data/instagram-posts.ts` (55 LOC), `InstagramPostGrid.tsx` (54 LOC), and `/public/images/{culture,spatial}/` wired into `culture/page.tsx` (24 LOC) and `spatial/page.tsx` (30 LOC) with `4:5`/`1:1` lazy-loaded cards.
- **feat(hero):** Upgraded `PhoneMockup.tsx` (139 LOC) + `phone-mockup.css` (93 LOC) to a true 3D 9:16 vertical iPhone chassis with extruded metallic edge, physical buttons, desktop hover tilt, mobile static angle, and 6 verified `@DishantNaik` YouTube Shorts in `videoData.ts` (38 LOC).
- **feat(hero,services):** Restored lightweight 3D YouTube `PhoneMockup.tsx` (112 LOC, `44x44px` side buttons + touch swipe + YouTube facade), consolidated services into 3 pillars (`ServicesPillars.tsx`, 75 LOC), and refactored `Hero3D.tsx` (73 LOC) for Android mobile.
- **docs:** Initialized `/docs` (`CONTEXT.md`, `ARCHITECTURE.md`, `CHANGELOG.md`, `DECISIONS.md`) for 150-LOC modular SDLC.
- **feat:** Added transparent `public/logo.png` to `Navbar.tsx` and extracted CV/socials into `src/config/profile.ts` and `src/config/socials.ts`.

## 2026-12-09
- **perf:** Capped `GlobalCanvas.tsx` DPR at `[1, 1.5]`, reduced `Sparkles` counts, throttled `AsciiMatrixBackground.tsx` to ~24 FPS with `IntersectionObserver`, and replaced `blur-3xl` in `Hero3D.tsx` with `radial-gradient`.
- **feat:** Added `public/qr-danger-labs.svg` and `InstagramConnectCard.tsx` (`@danger.labs` QR, Follow button, `7559121720` call/WhatsApp).
- **fix:** Configured `output: 'export'`, `basePath: '/danger-design-portfolio'`, and `./out` artifact upload in `.github/workflows/deploy.yml` for GitHub Pages.
