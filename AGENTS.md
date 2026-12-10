# chirag-me — agent guide

Astro static personal dashboard for me.oriz.in (mirror: mirror.oriz.in). Workspace rules live in `C:/ws/AGENTS.md`; repo knowledge in `okf/index.md` (read it first).

## Commands

- Install: `npm ci` (npm, not pnpm: pnpm skips `@esbuild/win32-x64` on Windows).
- Build: `npm run build` (AI context + `astro build`; never fetches data). Healthy: `79 page(s) built ... Complete!`.
- Test: `npx playwright install chromium` once, then `npm run test:e2e`. Healthy: `1 passed`.
- Data refresh: `npm run fetch-data` only with feed credentials; `refresh-data.yml` runs it on schedule.

## Rules

- Main only, conventional commits, noreply identity. Scan with betterleaks before push.
- Public repo: never commit private data (contact sheets, salary, credentials, raw account dumps, location history). Net worth stays in gitignored `src/data/networth.private.json`.
- Clerk and Firebase are optional and gate nothing public. Client keys only (`PUBLIC_*`); secrets stay in CI.
- AI via `@chirag127/oz-ai`; must degrade gracefully.
- OKF: modify or delete notes in place, never deprecate, never create `log.md`.
- Deploy: push to `main`; `deploy.yml` runs `wrangler pages deploy dist --project-name=oriz-me`.
