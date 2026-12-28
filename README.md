# matthewmeza.com

Personal site for Matthew Meza. Next.js, exported as a static site, hosted on Cloudflare Pages.
Visual system: **Direction 4B brand guidelines** (Paper / Graphite / Signal Orange / Deep Navy, DM Sans + IBM Plex Mono, truss mark).

## Edit content

| What | Where |
|---|---|
| All copy: hero, metrics, crossings, capabilities, focus areas, About page | `src/content.ts` |
| Colors, type, spacing, light and dark mode | `src/app/globals.css` (tokens at the top) |
| Logo mark and lockup | `src/components/Brand.tsx` |
| Logo animation in the hero | `src/components/AnimatedMark.tsx`, clips in `public/media/` |
| Node divider | `src/components/NodeDivider.tsx` |
| Value creation framework (interactive) | `src/components/frameworks/` |
| Articles | `content/writing/` (see Writing below) |
| Photography (generated with Higgsfield) | `public/images/bridge-*`, `crossing-*`, `steel-navy-*` |
| Official logo animation, full length (paper and graphite) | `public/brand/logo-animation-*.mp4` |
| Portrait, social card, icons | `public/images/`, `public/icon.svg`, `public/favicon.ico`, `public/apple-icon.png` |

`assets/meza-headshot.jpg` is the full resolution original and is not deployed.

### Writing

Each article is one file, `content/writing/<slug>.md`. The file name is the slug (lowercase letters, numbers, hyphens).

```
---
title: "Article title"
date: "2026-12-27"
lever: "people"
summary: "One sentence of 40 to 160 characters."
---

Plain paragraphs separated by blank lines. No headings, lists, links, bold or HTML.
```

`lever` is `policy`, `process` or `people`. A malformed file fails the build with an error that names it (`src/lib/writing.ts`).
The Writing link and the sitemap entries appear with the first article. Each article's social card is drawn at build time in `src/app/images/og/`, using the fonts in `assets/fonts/`.

### Brand rules worth remembering
- Paper is the primary mode; graphite is the dark mode (toggle in the header).
- Signal Orange is for nodes, accents and buttons with **graphite text**. Never orange text on paper (2.9:1, fails contrast).
- Do not recolor, stretch, rotate or add effects to the mark.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to /out
```

## Deployment (Cloudflare Pages)

- Build command: `npm run build`
- Build output directory: `out`
- Environment variable: `NODE_VERSION` = `22`

Push to `main` and Cloudflare rebuilds automatically. If a change does not appear, purge the Cloudflare cache.
