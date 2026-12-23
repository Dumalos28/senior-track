# The Senior Track

**Short notes, real sources, and the habits that make you someone who can build — not a vibe coder.**

A sixteen-track field guide for learning web development like a senior developer: HTML, CSS,
JavaScript, TypeScript, Git & GitHub, SQL & Databases, PHP, Laravel, React, Node.js, Python, Java,
C# & .NET, Security, Linux & Deploy, and Jobs & OJT — each on its own page with a handful of
straight-talking tips, clickable hand-picked sources, one thing to build, and the traps to skip.

There is **no home page**: opening the site lands directly on **Track 01 — HTML**.
Every language/skill has its own page, linked from the index sidebar (desktop) and the swipeable
track chips (mobile). Everything uses the paper/ink/rust editorial design system and is animated
but light: HTML/CSS-first, one tiny inline script, no trackers, no framework runtime in the browser.

**Live site:** https://dumalos28.github.io/senior-track/
**Repo:** https://github.com/Dumalos28/senior-track

---

## Tracks

| # | Track | URL | What it covers |
| --- | --- | --- | --- |
| 01 | HTML | `/` | Structure, semantics, forms, validation |
| 02 | CSS | `/css/` | Box model, Flexbox/Grid, responsive, tokens |
| 03 | JavaScript | `/javascript/` | Core language, DOM, async, debugging |
| 04 | TypeScript | `/typescript/` | Types after JS, strict mode, generics later |
| 05 | Git & GitHub | `/git/` | Commit loop, branches, READMEs, Pages |
| 06 | SQL & Databases | `/sql/` | ERD, joins, constraints, indexes, PDO |
| 07 | PHP | `/php/` | PHP 8.3+, forms, sessions, PDO, security |
| 08 | Laravel | `/laravel/` | Laravel 13: routing, Blade, Eloquent, Pest |
| 09 | React | `/react/` | Components, state, effects, data |
| 10 | Node.js | `/node/` | HTTP, APIs, validation, auth, tests |
| 11 | Python | `/python/` | Core syntax, scripts, venv, one specialisation |
| 12 | Java | `/java/` | OOP, collections, Spring Boot, SQL |
| 13 | C# & .NET | `/csharp/` | C# language, LINQ, ASP.NET Core, EF Core |
| 14 | Security | `/security/` | OWASP Top 10, auth, RBAC, audit logs |
| 15 | Linux & Deploy | `/deploy/` | Terminal, servers, HTTPS, backups, CI |
| 16 | Jobs & OJT | `/career/` | Proof over claims, interviews, DSA, applications |

Plus **`/method/`** — the rules for learning like a senior: ten study rules, AI guard rails, a weekly
rhythm and the timeless topics every developer should know.

---

## Features

- **No homepage, no fluff** — `/` is the HTML track; `/html` aliases to `/`.
- **Per-track layout** — big serif title, typed code specimen (typewriter animation), "why OJT &
  jobs care" callout, *learn in this order* steps, *senior habits*, *traps to skip*, *build to
  prove it* card, and clickable **sources** (docs / courses / practice / video / books).
- **Progress tracking** — "Mark as started" per track, saved in `localStorage`; sidebar dots and a
  progress bar update instantly and survive navigation. No accounts, no network, no tracking.
- **Motion** — masked hero line reveal, scroll-staggered sections, typewriter code specimen, reading
  progress line, scroll-aware compact header, animated source cards, CSS cross-page transitions.
  Full `prefers-reduced-motion` support; everything readable with JavaScript disabled.
- **Responsive** — tested at 1440px desktop, 412px Android, 360px small Android; 44px+ tap targets,
  16px form text, no horizontal overflow.
- **Lightweight** — static pages; one inline `<script>` (~7 KB before gzip) plus 4 self-hosted
  `.woff2` font files. No image assets except the OG card and favicon.
- **SEO** — canonical URLs, Open Graph/Twitter card (`/og.png`), sitemap, `robots.txt`, 404 page.
- **Accessible** — one `<h1>` per page, landmarks, skip link, `aria-current`, labelled controls,
  `aria-pressed` on the progress toggle, status roles where needed, contrast checked.

---

## Stack

| Layer | Choice |
| --- | --- |
| Site generator | **Astro 7** (static output, `format: 'directory'`) |
| Styling | **Tailwind CSS v4** + CSS-first `@theme` tokens in `src/styles/global.css` |
| Fonts | **Instrument Serif** (display), **Instrument Sans** (body), **JetBrains Mono** (labels) via Fontsource |
| Interactivity | Vanilla TypeScript (`src/scripts/motion.ts`, `src/scripts/progress.ts`), no UI framework |
| Content | Typed data files: `src/data/tracks-*.ts` + `src/data/types.ts` |
| Hosting | **GitHub Pages** via GitHub Actions (`.github/workflows/deploy.yml`) |

### Design tokens (`src/styles/global.css`)

| Token | Value | Job |
| --- | --- | --- |
| `--color-paper` | `#f3efe4` | page background |
| `--color-paper-2` | `#e9e3d2` | cards, callouts |
| `--color-ink` | `#13120e` | primary text |
| `--color-ink-2` | `#3c3930` | body copy |
| `--color-ink-3` | `#655f50` | muted labels |
| `--color-rule` | `#cbc2ac` | hairlines & borders |
| `--color-signal` | `#c43d12` | the single accent (rust) |
| `--color-ember` | `#ff7a4d` | accent on dark backgrounds |

Editorial rules: `max-width: 82rem` shell; `clamp()` fluid headings with tight `line-height` and
negative letter-spacing; one italic accent word; mono uppercase labels (`11px`, `0.13em` tracking);
hairline rules instead of boxes; hard offset shadows on feature cards; square corners.

---

## Run locally

Requires **Node 22+** (built on Node 26).

```bash
npm install
npm run dev        # http://localhost:4321  (root = HTML track)
npm run build      # static build into dist/
npm run preview    # serve the production build
```

To test the GitHub Pages base path locally (Git Bash needs `MSYS_NO_PATHCONV=1`):

```bash
MSYS_NO_PATHCONV=1 SITE_URL="https://dumalos28.github.io" BASE_PATH="/senior-track/" npm run build
MSYS_NO_PATHCONV=1 BASE_PATH="/senior-track/" npm run preview
# → http://localhost:4322/senior-track/
```

Environment variables are only needed for production builds:

| Variable | Example | Purpose |
| --- | --- | --- |
| `SITE_URL` | `https://dumalos28.github.io` | Origin used for canonical, OG image, sitemap, robots |
| `BASE_PATH` | `/senior-track/` | Sub-path when hosted as a GitHub project page (default `/`) |

The GitHub Actions workflow supplies both automatically from `actions/configure-pages`.

---

## Editing the content

All copy lives in TypeScript data files — no CMS, no database:

| File | What is inside |
| --- | --- |
| `src/data/types.ts` | Shape of a track (`Track`, `Step`, `Source`, `TrackCode`) |
| `src/data/tracks-foundations.ts` | 01 HTML → 05 Git & GitHub |
| `src/data/tracks-stack.ts` | 06 SQL → 13 C# & .NET |
| `src/data/tracks-pro.ts` | 14 Security → 16 Jobs & OJT |
| `src/data/tracks.ts` | Combined list, sidebar groups, neighbours (prev/next) |
| `src/data/site.ts` | Site name, author, GitHub links, description |
| `src/pages/method.astro` | The Method page content (rules, AI guard rails, weekly rhythm, timeless topics) |

Each track looks like this:

```ts
{
  slug: 'css',              // → /css/  (slug 'html' is special: served at /)
  num: '02',
  name: 'CSS',
  kicker: 'Layout & taste',
  subtitle: 'Layout, rhythm, and taste you can defend.',
  lede: '…one or two sentences…',
  job: '…why OJT & jobs care…',
  code: { label: 'specimen.css', lines: ['…', '…'] },
  steps: [{ title: '…', body: '…' }],   // 3–4 "learn in this order"
  tips: ['…'],                           // senior habits
  traps: ['…'],                          // what wastes months
  build: 'One thing to build…',
  proof: 'How to publish it…',
  sources: [{ label: 'MDN — CSS', href: 'https://developer.mozilla.org/…', note: '…', tag: 'Docs' }],
}
```

To add a track: append an entry (with the next `num`) to one of the `tracks-*.ts` files — a page,
sidebar entry, chip, sitemap URL and prev/next link are all generated automatically. To remove or
reorder, edit the arrays; `foundations`, `stack` and `pro` define the sidebar groups.

---

## Publish / deploy

The repo ships with `.github/workflows/deploy.yml`. Every push to `main` builds the site and
deploys it to GitHub Pages.

First time (or to create a fresh repo), with the GitHub CLI logged in:

```bash
gh auth login --hostname github.com --git-protocol https --web --scopes "repo,workflow"
npm run publish                # creates repo "senior-track", enables Pages, pushes, waits, prints the URL
# or: npm run publish -- --repo my-repo-name
```

`scripts/publish.mjs` does the whole flow: creates the public repo if missing, enables GitHub Pages
with **GitHub Actions** as the source, pushes `main`, waits for the workflow to finish and polls the
live URL.

Manual equivalent:

```bash
gh repo create <user>/senior-track --public
gh api -X POST repos/<user>/senior-track/pages -f build_type=workflow
git push -u origin main
```

---

## Project structure

```
├─ astro.config.mjs            # Astro 7 static, sitemap, Tailwind Vite plugin, env-driven site/base
├─ public/                     # favicon.svg, og.png
├─ scripts/publish.mjs         # one-command GitHub publish + Pages
├─ .github/workflows/deploy.yml
└─ src/
   ├─ data/                    # site.ts, types.ts, tracks-foundations/stack/pro.ts, tracks.ts
   ├─ layouts/Base.astro       # fonts, global CSS, header, footer, inline scripts
   ├─ components/
   │  ├─ BaseHead.astro        # meta, canonical, OG/Twitter, favicon, sitemap link
   │  ├─ SiteHeader.astro      # brand + Method + GitHub
   │  ├─ SiteFooter.astro
   │  ├─ TrackIndex.astro      # desktop sticky index + progress widget + mobile chips
   │  ├─ TrackView.astro       # full track page layout
   │  ├─ SpecimenCard.astro    # dark code card with typewriter cursor
   │  ├─ SourcesList.astro     # clickable source cards
   │  ├─ ProgressButton.astro  # "mark as started" toggle
   │  └─ PrevNext.astro
   ├─ pages/
   │  ├─ index.astro           # Track 01 — HTML (site root)
   │  ├─ [slug].astro          # all other tracks
   │  ├─ method.astro          # the learning method
   │  ├─ html.astro            # /html → / redirect
   │  ├─ 404.astro
   │  └─ robots.txt.ts
   ├─ scripts/motion.ts        # reveal, typewriter, chips, header, reading progress
   ├─ scripts/progress.ts      # localStorage progress (tracks started)
   ├─ styles/global.css        # tokens, components, motion
   └─ lib/url.ts               # base-path aware href() / asset()
```

---

## Verified

Tested against the production build with Chrome + DevTools Protocol and Android touch emulation:

- All **17 content pages + method + 404** return 200; `/html` redirects; `/robots.txt`, sitemap,
  `og.png`, favicon and hashed CSS all resolve (also under `/senior-track/` base path).
- **0 accessibility/SEO issues** on a static audit of 17 pages (one `<h1>`, labels, no duplicate
  ids, no empty links/buttons, heading order, canonical, meta description).
- **0 broken internal links/assets**; 112 unique external learning links checked — 90 verified,
  3 bot-blocked (serve normally in browsers), 2 dead links replaced (Laravel Bootcamp →
  `laravel.com/learn`, Patterns.dev → React docs), the rest are search-engine/verify URLs.
- Motion: 21/21 reveal items complete after scroll, typewriter finishes, cursor present,
  `prefers-reduced-motion` disables everything; **0 console errors**.
- Progress toggle: `aria-pressed`, label, sidebar dot, bar width and `localStorage` all update;
  persists across navigation (`/css` → `/javascript` shows 1 started, 6.25%).
- No horizontal overflow at **1440px, 412px (Android), 360px**; tap targets ≥ 44px on touch.
- Production build passes with local base (`/`) and GitHub Pages base (`/senior-track/`).

---

## Credits

Built by **Kyle Jasper S. Dumalos** ([@Dumalos28](https://github.com/Dumalos28)).
Sources belong to their authors — MDN, web.dev, javascript.info, php.net, Laravel, OWASP,
PortSwigger, freeCodeCamp, Frontend Mentor, Exercism and many more; every link opens the original.
Typefaces: Instrument Serif, Instrument Sans, JetBrains Mono (SIL Open Font License, via Fontsource).
