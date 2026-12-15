# Architecture Decision Records (ADR)

## ADR-001: Next.js Static Export (`output: 'export'`) for GitHub Pages
- **Decision:** Use `output: 'export'` with `trailingSlash: true` and `basePath: '/danger-design-portfolio'` in GitHub Actions, uploading `./out`.
- **Reason:** GitHub Pages serves static files only; dynamic API routes (`/api/contact`) are replaced with a client-side `mailto:` fallback.

## ADR-002: Strict 150-LOC Modular Cap
- **Decision:** Every source file must be ≤ 150 LOC with single responsibility, refactored incrementally via the Strangler Fig pattern.
- **Reason:** Keeps components maintainable, prevents context bloat, and ensures zero regressions on the live site.

## ADR-003: Human-First Copy & Zero Robotic Jargon
- **Decision:** Ban all fake telemetry, robotic jargon, and developer-speak from client-facing UI; enforce via `tests/unit.test.mjs` and `AGENTS.md`.
- **Reason:** Visitors and clients must immediately understand services, work, and contact actions without confusing sci-fi/system filler text.
