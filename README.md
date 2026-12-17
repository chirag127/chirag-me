# oriz-personal-me

Chirag Singhal's personal site: work, a media library and life stats. Part of oriz.in.

- Live: https://oriz.in/me/
- Old addresses `me.oriz.in` and `chirag127.com` redirect (301) to the same page under `oriz.in/me/`.
- Installable as its own app (PWA scope `/me/`).

## What it does

- **Work:** career, projects, skills, education, certifications, open source, writing, resume.
- **Library:** music, movies, TV, anime, manga, books, gaming, videos, podcasts and an activity feed.
- **Me:** now, story, timeline, values, goals, gear, coding activity, journal, health, digital twin, FAQ.
- Data from about 30 public APIs is fetched on a schedule into `public/data/*.json`. The build only reads
  these snapshots, so there is no runtime backend.

## Tech

- Astro 7 static output with React 19 islands and Tailwind v4.
- Look and layout from oriz-kit (`@chirag127/oriz-shell`, `@chirag127/oriz-design`): shadcn/ui with a Light,
  Dark and System theme that is applied before the first paint.
- Sign-in with the shared oriz.in Firebase project (`@chirag127/auth`): Google, or an email link.
- Net worth is owner-only: it is read from Firestore after sign-in and is never in the build.
- Cloudflare Web Analytics (cookieless). GA4, Microsoft Clarity and PostHog load only after consent. No ads.

## Develop

See [CONTRIBUTING.md](CONTRIBUTING.md). Short version, inside an oriz-site checkout:

```bash
cd subs/oriz-personal/subs/oriz-personal-me
pnpm install
pnpm build
pnpm test:e2e
```

## Configuration

Names only; see `.env.example`. `PUBLIC_*` values ship to the browser by design. Feed keys are build-time CI
secrets for `refresh-data.yml`.

## Deploy

oriz-site builds this repo and serves it at `oriz.in/me/` from its static-assets Worker. There is no separate
Worker or Pages project.

## License

Code AGPL-3.0-or-later (see [LICENSE](LICENSE)). Prose CC-BY-4.0.
