# aaryanpaneru.com.np

Personal portfolio and blog for **Aaryan Paneru** — a static site built with [Astro](https://astro.build), deployed on [Vercel](https://vercel.com), with a built-in browser-based admin for writing posts from anywhere (including a phone).

**Live:** https://aaryanpaneru.com.np

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Astro 7 (static output) |
| Styling | Hand-written CSS with custom properties (no UI framework) |
| Fonts | Instrument Serif · Inter Variable · JetBrains Mono Variable (self-hosted via Fontsource) |
| Content | Astro content collections (Markdown in `src/content/blog`) |
| Admin | Static `/admin` page + two Vercel serverless functions for GitHub OAuth |
| Deploy | Vercel (auto-deploy on push to `main`) |
| Extras | `@astrojs/sitemap`, Astro `ClientRouter` view transitions |

## Features

- **Home** — animated video banner, pixel avatar with crimson ring and status pip, bio pills, location with hover map popup, social links and pinned posts.
- **Blog** — all posts newest first, tag filter chips with counts, blur-others-on-hover post list.
- **Post page** — serif title, meta row (date · tag · read time), share button, reading progress bar and reveal-on-scroll article blocks.
- **⌘K command palette** — fuzzy search across titles, descriptions and tags with keyboard navigation and match highlighting.
- **Theme** — obsidian + crimson dark theme by default, editorial-paper light theme, circular reveal transition from the toggle.
- **SEO** — canonical URLs, Open Graph / Twitter cards (a post's first image becomes its `og:image`), sitemap.
- **Motion** — client-side page transitions with shared title/description morph, entrance animations, hover micro-interactions; everything respects `prefers-reduced-motion`.
- **Performance** — video banner instead of a GIF, compressed images, self-hosted fonts, zero UI framework JS.

## Admin — writing posts

Open **https://aaryanpaneru.com.np/admin/**. Logged out, it shows only a **Login with GitHub** button; after login the editor appears.

### GitHub OAuth setup (one-time)

1. GitHub → **Settings → Developer settings → OAuth Apps → New OAuth App**
   - Homepage URL: `https://aaryanpaneru.com.np`
   - Authorization callback URL: `https://aaryanpaneru.com.np/api/callback`
2. Copy the Client ID and generate a Client Secret.
3. In Vercel → Project → **Settings → Environment Variables**, add:
   - `GITHUB_CLIENT_ID`
   - `GITHUB_CLIENT_SECRET`
4. Redeploy the project.

`api/auth.js` redirects to GitHub, `api/callback.js` exchanges the code for a token and returns it to `/admin` (stored in the browser's `localStorage`).

### What the editor can do

- Article-style form: serif title, description, date (can't be set before today for new posts), comma-separated tags
- **Pin to home** checkbox — only pinned posts appear on the home page
- **Write / Preview** tabs with a small Markdown renderer
- Toolbar: **B**, **I**, **U** wrap the selected text; **Add image** uploads to `public/images/` and inserts the Markdown
- Image strip under the editor renders thumbnails of images used in the post with an ✕ to remove them
- Live **word count + estimated read time**
- **Existing posts** list sorted newest first, each row with **Pin/Pinned** and **Delete** buttons
- Delete asks for confirmation and also deletes images that no other post uses
- "Share" is available on the public post page (native share sheet, else copies the link)

## Content model

Posts live in `src/content/blog/<slug>.md`; the filename is the URL (`/blog/<slug>/`).

```md
---
title: "My post title"
description: "One-line summary shown on the blog list and search."
date: 2027-01-15
tags: ["travel", "photos"]
pinned: true
draft: false
---

Write the post in Markdown here.
```

| Field | Type | Notes |
| --- | --- | --- |
| `title` | string | required |
| `description` | string | required, one line |
| `date` | date | required, `YYYY-MM-DD` |
| `tags` | string[] | default `[]`, powers filter chips + search |
| `draft` | boolean | default `false` — set `true` to hide the post |
| `pinned` | boolean | default `false` — shown on home |

Images: put files in `public/images/` and reference them as `/images/<name>`.

## Project structure

```
├── api/
│   ├── auth.js              # Redirects to GitHub OAuth authorize
│   └── callback.js          # Exchanges code → token, redirects back to /admin
├── public/
│   ├── admin/index.html     # Standalone blog editor (GitHub API)
│   ├── banner.mp4           # Home video banner + poster
│   ├── banner-poster.jpg
│   ├── og-image.jpg         # Default Open Graph card (1200×630)
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.astro     # Top bar: nav, search trigger, theme toggle
│   │   ├── Search.astro     # ⌘K fuzzy command palette
│   │   ├── ThemeToggle.astro# Light/dark toggle + circular reveal
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── PostList.astro   # Post list used on the home page
│   │   ├── Location.astro   # "Kathmandu, Nepal" with hover map popup
│   │   └── SocialLinks.astro
│   ├── content.config.ts    # `blog` collection schema
│   ├── content/blog/        # Markdown posts
│   ├── data/site.ts         # Profile, location, socials
│   ├── layouts/BaseLayout.astro  # HTML shell, SEO, theme init, search index
│   ├── pages/
│   │   ├── index.astro      # Home (pinned posts)
│   │   ├── blog/index.astro # All posts + tag filters
│   │   ├── blog/[...slug].astro # Post page
│   │   └── 404.astro
│   └── styles/global.css    # Design tokens + base styles
├── astro.config.mjs
├── vercel.json
└── AGENTS.md                # Repo rules for coding agents
```

## Getting started

Requires **Node 22+**.

```bash
npm install      # install dependencies
npm run dev      # dev server → http://localhost:4321
npm run build    # production build → dist/
npm run preview  # preview the production build
```

The admin page is at `http://localhost:4321/admin/index.html` in dev.

## Deployment

Deployed on **Vercel** — every push to `main` auto-deploys.

- Framework: Astro · Build: `npm run build` · Output: `dist`
- Domain `aaryanpaneru.com.np` uses Vercel DNS (`ns1.vercel-dns.com`, `ns2.vercel-dns.com`)
- Serverless functions in `/api` power the admin's GitHub OAuth

Environment variables (Vercel → Settings → Environment Variables):

| Name | Purpose |
| --- | --- |
| `GITHUB_CLIENT_ID` | GitHub OAuth App client id |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth App client secret |

## Design system

| Token | Dark (default) | Light |
| --- | --- | --- |
| Background | `#070709` | `#f7f4ee` |
| Surface | `#111114` | `#efeae0` |
| Border | `rgba(255,255,255,0.08)` | `rgba(0,0,0,0.08)` |
| Text | `#f4f4f6` | `#18181b` |
| Muted | `#8e8e98` | `#63636c` |
| Accent | `#e11d48` | `#be123c` |

- **Fonts**: `--font-serif` (Instrument Serif, headings), `--font-sans` (Inter Variable), `--font-mono` (JetBrains Mono Variable, dates/code/meta)
- **Layout**: 720px centred column, 24px desktop / 16px mobile gutters
- **Easing**: `--ease-out` and `--ease-in-out` used by all transitions
- Theme is stored in `localStorage` (`theme`) and set via `data-theme` on `<html>`; the init script re-applies it after client-side navigation.

