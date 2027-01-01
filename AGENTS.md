# AGENTS.md

Project instructions for agents and contributors working in this repo.

## Project

Personal portfolio and blog for Aaryan Paneru. Static site built with Astro,
deployed to GitHub Pages at https://aaryanpaneru.com.np.

- `src/pages/` — file-based routes (`index`, `blog/`, `404`)
- `src/layouts/BaseLayout.astro` — HTML shell, meta/OG tags, canonical URL, theme init, search index
- `src/components/` — `Header`, `Footer`, `Search`, `ThemeToggle`, `SocialLinks`, `PostList`
- `src/data/site.ts` — profile data
- `src/content/blog/*.md` — blog posts (content collection)
- `src/content.config.ts` — collection schema
- `src/styles/global.css` — design tokens and global styles
- `public/` — static assets, `CNAME`, `favicon.svg`, `avatar.jpg`, `banner.gif`, `images/`
- `.github/workflows/deploy.yml` — deploy on push to `main`

## Commands

| Task | Command |
| --- | --- |
| Install dependencies | `npm install` |
| Dev server | `npm run dev` |
| Production build | `npm run build` |
| Preview build | `npm run preview` |

The Astro dev server runs as a background daemon in this environment. Stop it
with `astro dev stop`; inspect it with `astro dev logs` and `astro dev status`.

## Commits — required

Commit every logical change as you make it, using
[Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(optional scope): <summary>
```

- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`
- One logical change per commit — never bundle unrelated edits
- Imperative mood, lowercase summary, no trailing period
- Scope when helpful: `feat(blog): ...`, `fix(header): ...`
- Breaking changes: add `!` after the type/scope and explain in the body
- Never commit `dist/`, `.astro/`, `node_modules/`, or secrets
- Do not push unless asked

Examples: `feat(blog): add tags to blog cards`, `fix: correct canonical URL on post pages`,
`docs: add AGENTS.md`.

## Code and design taste

- Use `.astro` components with scoped `<style>` for component CSS; shared tokens
  and utilities belong in `src/styles/global.css`.
- No UI framework (React/Vue/Svelte) unless there is a concrete need. Plain
  `.astro` + CSS first; keep JavaScript zero by default.
- Always use the CSS variables (`--bg`, `--surface`, `--nav-bg`, `--border`,
  `--border-strong`, `--text`, `--muted`, `--faint`, `--accent`, `--glow`,
  `--radius`) — never hard-code the palette in components.
- Dark "obsidian + crimson" theme (`#070709` / `#e11d48`) is the default;
  light theme (`#f7f4ee` / `#be123c`) via the sun/moon toggle: `data-theme` on
  `<html>`, persisted in `localStorage`. Keep both themes working.
- Typography: Instrument Serif for display (`.serif`), Inter for UI, JetBrains
  Mono for meta labels (`.mono`).
- Layout: centered 720px column, floating frosted-glass pill navbar, card rows
  (`.post-row`, `.spotlight`), bento grid on the home page, grain + ambient
  glow + scroll progress bar from `BaseLayout`.
- Semantic HTML, one `<h1>` per page, `alt` text on meaningful images,
  `aria-label` on icon-only links, `aria-current="page"` in the nav.
- Internal links are root-relative and without a trailing slash: `/blog`,
  `/blog/<slug>`.
- File names are lowercase kebab-case; components are PascalCase `.astro`.
- Copy is short, warm and first-person. No lorem ipsum, no emoji in UI copy.
- Add code comments only when something is not obvious from the code itself.
- Navigation uses Astro's `<ClientRouter />` (client-side routing + prefetch).
  Any script that touches the DOM must initialise inside
  `document.addEventListener('astro:page-load', …)` so listeners re-bind after
  navigation — never assume a full page reload.
- Keep dependencies minimal — every new package must earn its place.

## Adding a blog post

Create `src/content/blog/<slug>.md` and start it with frontmatter:

```yaml
---
title: My post title
description: One-line summary
date: 2027-01-15
tags: [travel, photos]
---
```

The body is Markdown. Set `draft: true` to hide a post from listings.
Images go in `public/images/` and are referenced as `/images/<name>`.

Profile data lives in `src/data/site.ts` — edit it there
rather than hard-coding content in pages.

## Before you finish

- Run `npm run build` — it must pass.
- For visual or routing changes, check the affected routes in dev.
- Commit each logical change with a conventional commit.
