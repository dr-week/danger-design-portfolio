# Architecture & Module Registry

## Folder Structure
- `src/app/` — Next.js App Router pages (`/`, `/cv`, `/lab`, `/spatial`, `/culture`, `/systems`, `/news`, `/work/[slug]`)
- `src/components/` — UI, 3D scenes, and page sections
- `src/config/` — Portfolio, profile, and social configuration
- `src/utils/` — Audio SFX, MDX, and className utilities
- `public/` — Static assets (`logo.png`, `qr-danger-labs.svg`, `textures/`)
- `.github/workflows/deploy.yml` — Static export build & GitHub Pages deployment

## Files Exceeding 150 LOC (Refactoring Queue)
| File | LOC | Target Split |
| :--- | :--- | :--- |
| `src/app/cv/page.tsx` | 694 | `cv/page.tsx` + `CvHeader.tsx` + `CvExperience.tsx` + `CvSkills.tsx` |
| `src/components/LabScene.tsx` | 343 | `LabScene.tsx` + `LabCanvas.tsx` + `LabOverlay.tsx` |
| `src/components/sections/Hero3D.tsx` | 308 | `Hero3D.tsx` + `HeroTerminalCard.tsx` + `HeroMetrics.tsx` |
| `src/config/portfolio.ts` | 262 | `projects.ts` + `portfolio.ts` |
| `src/components/WorkSection.tsx` | 219 | `WorkSection.tsx` + `WorkGrid.tsx` |
| `src/components/PhoneScene.tsx` | 202 | `PhoneScene.tsx` + `PhoneModel.tsx` |
| `src/components/ContactForm.tsx` | 189 | `ContactForm.tsx` + `ContactFormFields.tsx` |
| `src/components/ui/Navbar.tsx` | 180 | `Navbar.tsx` + `MobileMenu.tsx` |
| `src/components/RangeSection.tsx` | 176 | `RangeSection.tsx` + `RangeCard.tsx` |
| `src/components/sections/ContactSection.tsx` | 167 | `ContactSection.tsx` + `ContactFields.tsx` |
| `src/components/sections/DevRange.tsx` | 157 | `DevRange.tsx` + `DevRangeCard.tsx` |
