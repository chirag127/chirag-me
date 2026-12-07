---
type: Reference
description: npm scripts for chirag-me and what healthy output looks like.
tags: [commands, npm]
generated: {by: claude-code, at: 2026-12-07}
---

# Commands

Use npm on Windows. pnpm skips `@esbuild/win32-x64`. Not run; no output verified (2026-12-07).

- `npm install --legacy-peer-deps` installs dependencies.
- `npm run dev` runs `astro dev`.
- `npm run build` builds the AI context, then runs `astro build`. CI checks `dist/index.html` is non-empty.
- `npm run preview` serves `dist/`.
- `npm run fetch-data` refreshes `public/data/*.json`. Keyed feeds skip when their key is unset.
- `npm run test:e2e` runs the Playwright smoke test. (`tests/e2e/smoke.spec.ts`).
