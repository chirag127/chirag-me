---
type: Architecture
description: How data flows from public APIs into the static me.oriz.in build.
tags: [astro, architecture, data]
generated: {by: claude-code, at: 2026-12-07}
---

# Architecture

- `scripts/fetch-data.ts` pulls public APIs into `public/data/*.json`. `refresh-data.yml` runs it on a schedule.
- The snapshots are committed. They are the source of truth.
- `scripts/build-ai-context.mjs` turns the snapshots into `public/ai/context.json`. This is the retrieval corpus for the chat widget. It scores records by term overlap, and no model paraphrases them.
- `astro.config.mjs` sets `output: 'static'`. The site URL comes from `PUBLIC_SITE_URL` (default `https://me.oriz.in`). The base path comes from `GH_PAGES_BASE` (default `/`) for the GitHub Pages mirror.
- UI: Astro pages are in `src/pages/`, React islands in `src/components/`, and helpers in `src/lib/` (`api.ts`, `firebase.ts`, `site.ts`).
- Deploy: `deploy.yml` builds the site and deploys it to Cloudflare Pages. `gh-pages.yml` builds the mirror.
