# Contributing

## Setup

```bash
npm ci
```

## Develop

```bash
npm run dev        # Astro dev server (hot-reload)
npm run build      # build from snapshots; no feed credentials needed
```

Data refresh is explicit: run `npm run fetch-data` only with the required API
credentials. Ordinary builds preserve `public/data/` snapshots.

## Tests

```bash
npm run test:e2e   # Playwright end-to-end suite (build first)
```

Run `npx playwright install chromium` once before the first test run.

## Branch / PR conventions

- Commit direct to `main` for small fixes.
- For larger changes open a PR from a feature branch.
- Use conventional commits: `feat:`, `fix:`, `docs:`, `chore:`, etc.

## Code style

Astro + React + Tailwind. No extra formatter config — just keep your output
consistent with the surrounding code. TypeScript strict mode is on.
