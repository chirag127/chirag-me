// Site navigation for oriz.in/me. Every href is absolute and includes the /me base.
export type NavLink = { href: string; label: string; sub?: readonly NavLink[] }
export type NavGroup = { label: string; links: readonly NavLink[] }

export const TOP_NAV: readonly NavLink[] = [
  { href: '/me/', label: 'Home' },
  { href: '/me/work/', label: 'Work' },
  { href: '/me/library/', label: 'Library' },
  { href: '/me/profile/', label: 'Me' },
  { href: '/me/connect/', label: 'Connect' },
]

export const NAV_GROUPS: readonly NavGroup[] = [
  {
    label: 'Work',
    links: [
      { href: '/me/work/', label: 'Overview' },
      { href: '/me/work/career/', label: 'Career' },
      { href: '/me/work/projects/', label: 'Projects' },
      { href: '/me/work/skills/', label: 'Skills' },
      { href: '/me/work/education/', label: 'Education' },
      { href: '/me/work/certifications/', label: 'Certifications' },
      { href: '/me/work/open-source/', label: 'Open source' },
      { href: '/me/work/blog/', label: 'Writing' },
      { href: '/me/resume/', label: 'Resume' },
    ],
  },
  {
    label: 'Library',
    links: [
      { href: '/me/library/', label: 'All shelves' },
      { href: '/me/library/shelf/', label: 'Everything' },
      {
        href: '/me/library/music/',
        label: 'Music',
        sub: [
          { href: '/me/library/music/top-artists/', label: 'Top artists' },
          { href: '/me/library/music/top-tracks/', label: 'Top tracks' },
          { href: '/me/library/music/stats/', label: 'Stats' },
        ],
      },
      {
        href: '/me/library/movies/',
        label: 'Movies',
        sub: [
          { href: '/me/library/movies/watched/', label: 'Watched' },
          { href: '/me/library/movies/watchlist/', label: 'Watchlist' },
        ],
      },
      {
        href: '/me/library/tv/',
        label: 'TV shows',
        sub: [
          { href: '/me/library/tv/watching/', label: 'Watching' },
          { href: '/me/library/tv/completed/', label: 'Completed' },
        ],
      },
      {
        href: '/me/library/anime/',
        label: 'Anime',
        sub: [
          { href: '/me/library/anime/completed/', label: 'Completed' },
          { href: '/me/library/anime/plan-to-watch/', label: 'Plan to watch' },
        ],
      },
      {
        href: '/me/library/manga/',
        label: 'Manga',
        sub: [
          { href: '/me/library/manga/completed/', label: 'Completed' },
          { href: '/me/library/manga/plan-to-read/', label: 'Plan to read' },
        ],
      },
      {
        href: '/me/library/books/',
        label: 'Books',
        sub: [
          { href: '/me/library/books/read/', label: 'Read' },
          { href: '/me/library/books/want-to-read/', label: 'Want to read' },
          { href: '/me/library/books/reading/', label: 'Reading' },
        ],
      },
      { href: '/me/library/discover/', label: 'Discover' },
      { href: '/me/library/gaming/', label: 'Gaming' },
      { href: '/me/library/videos/', label: 'Videos' },
      { href: '/me/library/podcasts/', label: 'Podcasts' },
      { href: '/me/library/activity/', label: 'Activity' },
    ],
  },
  {
    label: 'Me',
    links: [
      { href: '/me/profile/', label: 'About' },
      { href: '/me/now/', label: 'Now' },
      { href: '/me/story/', label: 'Story' },
      { href: '/me/timeline/', label: 'Timeline' },
      { href: '/me/values/', label: 'Values' },
      { href: '/me/goals/', label: 'Goals' },
      { href: '/me/gear/', label: 'Gear' },
      { href: '/me/philosophy/', label: 'Philosophy' },
      { href: '/me/wakatime/', label: 'Coding activity' },
      { href: '/me/productivity/', label: 'Productivity' },
      { href: '/me/stats/', label: 'Dashboard' },
      { href: '/me/journal/', label: 'Journal' },
      { href: '/me/health/', label: 'Health' },
      { href: '/me/reddit/', label: 'Reddit' },
      { href: '/me/twin/', label: 'Digital twin' },
      { href: '/me/sources/', label: 'Sources' },
      { href: '/me/faq/', label: 'FAQ' },
    ],
  },
  {
    label: 'Connect',
    links: [
      { href: '/me/connect/', label: 'Links' },
      { href: '/me/connect/contact/', label: 'Contact' },
      { href: '/me/sign-in/', label: 'Account' },
    ],
  },
]

/** Normalises a path so /me/work and /me/work/ compare equal. */
export const norm = (p: string): string => (p.endsWith('/') ? p : `${p}/`)

/** True when `path` is the link or (for section pages) inside it. */
export function isCurrent(path: string, href: string): boolean {
  return norm(path) === norm(href)
}

/** Flat list for the Ctrl+K palette. */
export const ALL_LINKS: readonly NavLink[] = NAV_GROUPS.flatMap((g) =>
  g.links.flatMap((l) => [{ href: l.href, label: `${g.label}: ${l.label}` }, ...(l.sub ?? []).map((s) => ({ href: s.href, label: `${l.label}: ${s.label}` }))]),
)
