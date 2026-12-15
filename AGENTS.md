# AGENTS.md — Danger.Labs Portfolio (`danger-design-portfolio`)

## Commands
- **Unit Tests:** `npm test` (`node --test tests/unit.test.mjs`)
- **Type Check:** `npx tsc --noEmit`
- **Build (Static Export):** `npm run build` (outputs to `./out`)

## Architecture & Guardrails
- **Strict 150-LOC Cap:** Every source file in `src/` and `tests/` MUST be `<= 150` lines of code.
- **GitHub Pages `basePath`:** Static assets must use `withBasePath()` from `src/utils/path.ts` (`/danger-design-portfolio` in production).
- **No Drive Hotlinks:** Use compressed `.webp` assets in `public/portfolio/` or `public/images/`.
- **SDLC:** Follow `Spec -> Plan -> Build -> Verify` and update `/docs/CHANGELOG.md` in the same commit.
- **Security:** Never commit `.env` or secrets; CI runs `npm audit --audit-level=high`.
