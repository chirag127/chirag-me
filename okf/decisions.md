---
type: Reference
description: Design decisions evident in the chirag-me code and config.
tags: [decisions]
generated: {by: claude-code, at: 2026-12-07}
---

# Decisions

- Data is fetched at build time. There is no runtime backend. API snapshots are committed as JSON.
- `npm run build` does not fetch data, so CI and deploy cannot wipe the snapshots.
- The digital twin uses retrieved records verbatim, so stale data shows as stale. The Ask box is model-backed (oz-ai) and may paraphrase.
- Clerk and Firebase SSO are optional and gate nothing public.
- Use npm, not pnpm, on Windows because pnpm skips the esbuild optional binary.
