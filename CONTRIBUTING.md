# Contributing

## Setup

This repo builds inside `chirag127/oriz-site`, because it links the shared kit at
`../../../oriz-misc/subs/oriz-kit`. Clone oriz-site with submodules, then:

```bash
cd subs/oriz-personal/subs/oriz-personal-me
pnpm install
```

## Develop

```bash
pnpm dev      # Astro dev server at http://localhost:4321/me/
pnpm build    # build from snapshots; no feed credentials needed
```

Ordinary builds keep the `public/data/` snapshots. Only `refresh-data.yml` refreshes them.

## Tests

```bash
pnpm exec playwright install chromium   # once
pnpm test:e2e                           # smoke, theme, no trackers, axe in light and dark
```

## Conventions

- Commit to `main` for small fixes; open a PR for larger changes.
- Conventional commits: `feat:`, `fix:`, `docs:`, `chore:`.
- Use the kit components and tokens. Write every internal link with the `/me/` prefix.
