---
type: Reference
description: npm scripts for chirag-me and what healthy output looks like.
tags: [commands, npm]
generated: {by: claude-code, at: 2026-12-07}
---

# Commands

Use npm on Windows. pnpm skips `@esbuild/win32-x64`. Verified 2026-12-10: build printed `79 page(s) built`, e2e printed `1 passed`.

- `npm ci` installs dependencies (`.npmrc` sets `legacy-peer-deps`).
- `npm run dev` runs `astro dev`.
- `npm run build` builds the AI context, then runs `astro build`. CI checks `dist/index.html` is non-empty.
- `npm run preview` serves `dist/`.
- `npm run fetch-data` refreshes `public/data/*.json`. Keyed feeds skip when their key is unset.
- `npm run test:e2e` runs the Playwright smoke test (`tests/e2e/smoke.spec.ts`). CI runs it after the build.
