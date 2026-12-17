---
type: Architecture
description: How oriz.in/me is built, styled, signed in and deployed (after the 2026-12-17 move).
tags: [astro, architecture, data]
generated: {by: claude-code, at: 2026-12-17}
---

# Architecture

- Data: `scripts/fetch-data.ts` pulls public APIs into `public/data/*.json`. `refresh-data.yml` runs it daily
  and commits the snapshots, which are the source of truth. `pnpm build` never fetches.
- `scripts/build-ai-context.mjs` turns the snapshots into `public/ai/context.json` for the digital twin
  (`TwinChat.tsx`, keyword retrieval, no model). Every record link is forced under `/me/`.
- `astro.config.mjs`: `site: https://oriz.in`, `base: /me`, static output, PWA with scope `/me/`. It maps the
  `NEXT_PUBLIC_*` names that oriz-site CI uses to the `PUBLIC_*` names this site reads.
- Layout: `src/layouts/Layout.astro` wraps the kit `BaseLayout` (theme head script, consent-free Cloudflare
  beacon), kit `Header` (Light, Dark, System menu, Ctrl+K), `MeNav.astro` (grouped sidebar) and kit `Footer`.
  `src/lib/nav.ts` holds every link. `src/styles/global.css` imports the kit theme and maps the old class
  colour names to kit tokens.
- Privacy: `Privacy.tsx` renders the `@chirag127/consent` banner and loader (GA4, Clarity, PostHog after
  Accept) and starts the `@chirag127/errors` reporter after consent. The kit shell banner is not used, because
  it never enables Clarity.
- Auth: `src/lib/auth.ts` and `Account.tsx` use `@chirag127/auth` with the oriz.in Firebase project.
  Bookmarks are local and sync to `users/{uid}/me/bookmarks`; net worth reads `users/{uid}/me/networth`.
  The kit `firestore.rules` allow each user only their own subtree.
- Deploy: oriz-site `scripts/sites.mjs` builds this repo and serves `dist/` at `oriz.in/me/`.
