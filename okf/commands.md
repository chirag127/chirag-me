---
type: Reference
description: npm scripts for chirag-me and what healthy output looks like.
tags: [commands, npm]
generated: {by: claude-code, at: 2026-12-07}
---

# Commands

Use npm on Windows. pnpm skips `@esbuild/win32-x64`. These commands were not run in this session, so the outputs below are [GUESS] typical.

- `npm install --legacy-peer-deps` installs dependencies. Healthy: `added N packages`.
- `npm run dev` runs `astro dev`. Healthy: `Local http://localhost:4321/`.
- `npm run build` builds the AI context, then runs `astro build`. Healthy: ends with `Complete!` and `dist/index.html` exists.
- `npm run preview` serves `dist/`.
- `npm run fetch-data` refreshes `public/data/*.json`. It needs API keys. Without them it may write empty JSON.
- `npm run test:e2e` runs the Playwright smoke test. Healthy: `1 passed`.
