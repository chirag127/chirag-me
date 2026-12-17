# oriz-personal-me: agent guide

Astro 7 static personal site served at `https://oriz.in/me/`. Repo `chirag127/oriz-personal-me` (renamed from
`chirag-me`; GitHub refused `oriz-me` as a retired name). It is the `subs/oriz-personal-me` submodule of
`chirag127/oriz-personal`, inside `oriz-site`. Workspace rules: `C:/ws/AGENTS.md`. Read `okf/index.md` first.

## Commands

- Install: `pnpm install` (pnpm 12; `pnpm-workspace.yaml` allows the esbuild build script).
- Build: `pnpm build` (AI context + `astro build`; never fetches data). Healthy: `79 page(s) built ... Complete!`.
- Test: `pnpm exec playwright install chromium` once, then `pnpm test:e2e`. Healthy: `13 passed`.
- JS budget: `node ../../../oriz-misc/subs/oriz-kit/scripts/check-budget.ts dist --budget-kb=220 --base=/me`
  (in Git Bash set `MSYS_NO_PATHCONV=1`). Healthy: `budget OK: 79 pages`.
- Data refresh: `refresh-data.yml` runs `scripts/fetch-data.ts` on schedule with feed secrets.

## Rules

- Main only, conventional commits, noreply identity. betterleaks and the identity grep before every push.
- Base path is `/me`. Every internal link and fetch is written with the `/me/` prefix (Astro does not rewrite them).
- Design: oriz-kit shell and theme only (shadcn/ui, Tailwind v4, Light, Dark and System). The kit is linked from
  `../../../oriz-misc/subs/oriz-kit`; never edit or push the kit from here, ask the ORIZ coordinator.
- Sign-in: shared oriz.in Firebase project via `@chirag127/auth`. Client keys only (`PUBLIC_*`).
- Net worth is owner-only in Firestore (`users/{uid}/me/networth`). Never put figures in the repo or the build.
- Analytics: GA4, Clarity and PostHog load only after consent (`@chirag127/consent`). No ads.
- Public repo: never commit private data (contact sheets, salary, credentials, raw account dumps, location history).
- Deploy: oriz-site builds and deploys this site as part of `oriz.in` (its `scripts/sites.mjs`). No own Worker.
- OKF: modify or delete notes in place, never deprecate, never create `log.md`.
