# chirag-me — an engineer's instrument bench

> A public, static dashboard for [me.oriz.in](https://me.oriz.in) that aggregates Chirag Singhal's work, open source, media library, live coding activity, and life stats from ~30 public APIs at build time.

- **Live app:** https://me.oriz.in
- **Mirror:** https://mirror.oriz.in (full-site build via `.github/workflows/gh-pages.yml`)
- **For LLMs:** [llms.txt](https://me.oriz.in/llms.txt) · [llms-full.txt](https://me.oriz.in/llms-full.txt)
- **Repo:** https://github.com/chirag127/chirag-me

[![Deploy to Cloudflare Pages](https://github.com/chirag127/chirag-me/actions/workflows/deploy.yml/badge.svg)](https://github.com/chirag127/chirag-me/actions/workflows/deploy.yml)
[![GitHub stars](https://img.shields.io/github/stars/chirag127/chirag-me?style=flat)](https://github.com/chirag127/chirag-me/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/chirag127/chirag-me)](https://github.com/chirag127/chirag-me/commits/main)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)
[![Astro](https://img.shields.io/badge/Astro-6-BC52EE?logo=astro&logoColor=white)](https://astro.build)

## What it is / why it exists

A personal OS — an engineer's instrument bench. Rather than a static résumé page, `me.oriz.in` is a live public dashboard that pulls Chirag's career, open source, media, and lifestream from ~30 public APIs at build time and bakes them into static JSON, so there is no runtime backend to run or pay for. It is 100% client-side: no upload, no signup, no ads, no tracking wall. An optional oriz SSO exists but gates nothing public.

⭐ If this is useful, please **star the repo** — it helps others find it.

## How it works

```mermaid
flowchart LR
  APIs["~30 public APIs\n(WakaTime, GitHub, Last.fm, Trakt, MAL, Discord…)"] --> Fetch["scripts/fetch-data.ts\n(build-time)"]
  Fetch --> JSON["public/data/*.json\n(committed snapshots)"]
  JSON --> Astro["Astro static build"]
  Astro --> Site["me.oriz.in\n(Cloudflare Pages)"]
  OZ["@chirag127/oz-ai\n(Ask box, client-side g4f)"] -.in-browser.-> Site
  Cron["refresh-data.yml (scheduled)"] -.refreshes.-> JSON
```

## What it does

- **Work** — career, projects, skills, education, certifications, open source, writing.
- **Library** — music, movies, TV, anime, manga, books, gaming, podcasts + a live activity feed.
- **Me** — now, story, timeline, values, goals, gear, philosophy, coding activity, journal, health, AI digital twin, FAQ.
- **Live readouts** — WakaTime coding time, GitHub repos, Last.fm scrobbles, Trakt films, Discord presence.
- Data from ~30 APIs pulled at build time into static JSON — no runtime backend.

## Tech stack

- **Astro** (`output: static`) + **React 19** islands + **Tailwind v4**.
- **@vite-pwa/astro** — installable PWA; static shell offline, live data network-only.
- **@chirag127/oz-ai** — g4f client-side AI for the Ask box (`src/components/AskPortfolio.tsx`), no server key. The digital twin (`TwinChat.tsx`) uses keyword retrieval over `/ai/context.json`, no model.
- **@clerk/clerk-react** + **Firebase** — optional oriz SSO (gates nothing public).
- Hosted on **Cloudflare Pages**; a scheduled workflow refreshes data snapshots.

## Repo structure

```
src/
  components/          # dashboard surfaces (React islands + Astro)
  data/                # static content + typed data
  layouts/ · lib/ · pages/ · styles/
scripts/
  fetch-data.ts        # build-time fetch of ~30 APIs → public/data/*.json
  prepare-networth.mjs
public/data/*.json     # committed snapshots — source of truth
.github/workflows/
  ci.yml               # npm ci, build, Playwright
  deploy.yml           # npm run build + wrangler pages deploy (project oriz-me)
  gh-pages.yml         # full-site mirror at mirror.oriz.in
  refresh-data.yml     # scheduled data refresh (secrets present)
  build-resume-pdf.yml · megalinter.yml · package-android.yml
  package-windows.yml · prerelease.yml · process-takeout.yml
astro.config.mjs       # site: https://me.oriz.in
```

## Develop

Windows: use **npm**, not pnpm (pnpm skips `@esbuild/win32-x64`).

```bash
npm install --legacy-peer-deps
npm run dev              # astro dev
npm exec astro build     # build WITHOUT refreshing data (safe)
npm run test:e2e         # playwright
```

`npm run build` runs `scripts/build-ai-context.mjs` (writes `public/ai/context.json` from `public/data/*.json`), then `astro build`. It does not fetch APIs. `npm run fetch-data` runs `scripts/fetch-data.ts`; keyed feeds skip when their key is unset, leaving the snapshot untouched; keyless or username-default feeds still fetch and can overwrite their files [LIKELY]. The committed snapshots are the source of truth; `refresh-data.yml` refreshes them with secrets present.

Test: `tests/e2e/smoke.spec.ts` checks the home page loads without console errors. CI (`ci.yml`) runs `npm ci`, `npm run build`, Playwright, then `test -s dist/index.html`.

## Deploy

Push to `main` → `deploy.yml` runs `npm run build` (AI context + `astro build`) + `wrangler pages deploy dist --project-name=oriz-me` (needs `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID`). `gh-pages.yml` publishes a full-site mirror at https://mirror.oriz.in (served from root).

## Configuration

Names + purpose only — never commit real values. `PUBLIC_*` keys ship to the browser by design; the lifestream feed keys are build-time only. See `.env.example`.

| Variable | Purpose |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Deploy to Cloudflare Pages (CI secret). |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account for the Pages project. |
| `PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key; optional SSO, gates nothing public. |
| `PUBLIC_FIREBASE_*` | Firebase Web client config (API key, auth domain, project id, storage bucket, messaging sender id, app id). |
| `TRAKT_CLIENT_ID` / `TRAKT_USERNAME` | Trakt films/TV lifestream (build-time). |
| `MAL_CLIENT_ID` / `MAL_USERNAME` | MyAnimeList anime/manga (build-time). |
| `LASTFM_API_KEY` / `LASTFM_USERNAME` | Last.fm scrobbles (build-time). |
| `LISTENBRAINZ_USERNAME` | ListenBrainz listens (build-time). |
| `GOODREADS_USER_ID` | Goodreads books (build-time). |
| `DISCORD_USER_ID` | Discord presence (build-time). |

| `PUBLIC_SITE_URL` | Canonical site URL (default `https://me.oriz.in`). |
| `PUBLIC_OWNER_*` | Owner name, initials, role, employer, email, GitHub, LinkedIn, X. |
| `PUBLIC_FAMILY_NAME` / `PUBLIC_FAMILY_URL` | Site family label + link. |
| `PUBLIC_ANALYTICS_DOMAIN` | Analytics domain. |
| `PUBLIC_HIRE_ME` | Hire-me toggle [GUESS]. |
| `TRAKT_ACCESS_TOKEN` | Trakt auth (build-time). |
| `ANILIST_USERNAME` | AniList (build-time). |
| `HARDCOVER_TOKEN` / `HARDCOVER_USERNAME` | Hardcover books. |
| `OL_USERNAME` / `BGG_USERNAME` | Open Library, BoardGameGeek. |
| `IGDB_CLIENT_ID` / `IGDB_CLIENT_SECRET` | IGDB games. |
| `STEAM_API_KEY` / `STEAM_ID` | Steam. |
| `GH_USERNAME` / `NPM_USERNAME` / `DEVTO_USERNAME` / `HASHNODE_USERNAME` | Dev profiles. |
| `PRODUCTHUNT_TOKEN` | Product Hunt. |
| `TMDB_READ_ACCESS_TOKEN` / `MDBLIST_API_KEY` / `TVDB_API_KEY` | Film/TV metadata. |
| `HABITICA_USER_ID` / `HABITICA_API_TOKEN` | Habitica. |
| `TOGGL_API_TOKEN` / `WAKATIME_API_KEY` | Time + coding activity. |
| `PODCASTINDEX_API_KEY` / `PODCASTINDEX_API_SECRET` | Podcasts. |
| `SPOTIFY_CLIENT_ID` / `SPOTIFY_CLIENT_SECRET` / `SPOTIFY_REFRESH_TOKEN` | Spotify. |
| `NOTION_TOKEN` / `NOTION_JOURNAL_DB_ID` | Notion journal. |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` / `GOOGLE_REFRESH_TOKEN` | Google APIs. |

## Screenshots

_Placeholder — add a capture of the Work / Library / Me instrument bench._

## Part of the oriz family

One of ~80 sites in the **oriz** family. See how the fleet is built at [blog.oriz.in](https://blog.oriz.in).

- **Cost:** $0 on the Cloudflare free tier.

## Security

No secrets in the repo; the fleet uses a **sops + age** vault (`.env.enc`). Only `PUBLIC_*` client keys ship to the browser; deploy tokens and feed keys live in CI secrets, never in source. No private PII is embedded — this is a public, aggregate view of public work.

## Contributing

Issues and PRs welcome — keep them terse. Conventional commits, `main`-only. See [CONTRIBUTING.md](./CONTRIBUTING.md).

## Status / roadmap

Stable and live at me.oriz.in; data refreshed on schedule.

## Changelog

Conventional commits are the changelog.

## License

Code [MIT](./LICENSE). Prose CC-BY-4.0.

## Author

Chirag Singhal · chirag@oriz.in
