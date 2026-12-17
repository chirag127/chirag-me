---
type: Reference
description: pnpm scripts for oriz-personal-me and what healthy output looks like.
tags: [commands, pnpm]
generated: {by: claude-code, at: 2026-12-17}
---

# Commands

Verified 2026-12-17 on Windows with pnpm 12.28.0 and Node 26.

- `pnpm install`: `Done in ... using pnpm v12.28.0`. The esbuild build script is allowed in `pnpm-workspace.yaml`.
- `pnpm build`: `79 page(s) built ... Complete!`.
- `pnpm test:e2e`: `13 passed` (page smoke, theme before paint, theme menu, no trackers in HTML, no net worth
  figures, axe in light and dark).
- JS budget: `node ../../../oriz-misc/subs/oriz-kit/scripts/check-budget.ts dist --budget-kb=220 --base=/me`
  gives `budget OK: 79 pages; JS max 5.7 KB of 220 KB`. In Git Bash set `MSYS_NO_PATHCONV=1`, or `/me` is
  rewritten to a Windows path and every script reads as missing.
- `pnpm fetch-data` refreshes `public/data/*.json`. Keyed feeds skip when their key is unset.
