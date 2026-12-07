---
type: Architecture
description: How data flows from public APIs into the static me.oriz.in build.
tags: [astro, architecture, data]
generated: {by: claude-code, at: 2026-12-07}
---

# Architecture

- `scripts/fetch-data.ts` pulls public APIs into `public/data/*.json`. `refresh-data.yml` runs it on a schedule.
- The snapshots are committed. They are the source of truth.
- `scripts/build-ai-context.mjs` turns the snapshots into `public/ai/context.json`. It is the retrieval corpus for the digital twin (`TwinChat.tsx`), which scores records by term overlap with no model. A second surface, the Ask box (`AskPortfolio.tsx`, on `index.astro`), sends queries to an LLM via `@chirag127/oz-ai` `complete()`.
- `astro.config.mjs` sets `output: 'static'`. The site URL comes from `PUBLIC_SITE_URL` (default `https://me.oriz.in`). Base reads `GH_PAGES_BASE` (default `/`), but no workflow sets it; the mirror is root-served.
- UI: Astro pages are in `src/pages/`, React islands in `src/components/`, and helpers in `src/lib/` (`api.ts`, `firebase.ts`, `site.ts`).
- Deploy: `deploy.yml` builds the site and deploys it to Cloudflare Pages. `gh-pages.yml` builds the full site as a mirror at https://mirror.oriz.in.
