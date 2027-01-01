---
title: Building this site with Astro
description: Moving my old static HTML portfolio to Astro — and why it was worth it.
date: 2026-12-28
tags: [astro, webdev]
cover: /images/back.jpg
---

My old site was a handful of hand-written HTML files. It worked, but adding a
new post meant copying a page and editing it by hand.

This time I rebuilt it with [Astro](https://astro.build). A few things I like:

1. Pages are still just HTML-like components.
2. Posts live in Markdown, so writing a vlog entry is quick.
3. The output is a fast static site — perfect for GitHub Pages.

```bash
npm run dev
npm run build
```

If you're starting a portfolio, give Astro a try.
