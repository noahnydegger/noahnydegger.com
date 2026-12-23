# noahnydegger.com

[English](https://noahnydegger.com/) · [Deutsch](https://noahnydegger.com/de/) · [Research](https://noahnydegger.com/research/) · [Blog](https://noahnydegger.com/blog/)

This is the source for my personal website. I’m Noah Nydegger, a PhD student in hydrology and agricultural water management at WSL and Eawag, affiliated with the University of Basel. I use the site to share my research, CV and notes from my PhD.

[Astro](https://astro.build/) builds the English and German pages from shared templates and Markdown files. A Cloudflare Worker serves the static files in `dist/`.

## Run locally

Use Node.js 22.23.4 or newer and npm 9.6.5 or newer. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321/) for English or [localhost:4321/de/](http://localhost:4321/de/) for German. The development server shows drafts.

## Find the right file

| To change | Edit |
| --- | --- |
| Homepage introduction, “Now” line, affiliations, profiles and office address | [profile.ts](src/data/profile.ts) |
| About and Israel sections | [About.astro](src/views/About.astro) |
| CV entries, theses and awards | [cv.ts](src/data/cv.ts) |
| Research introduction | [Research.astro](src/views/Research.astro) |
| Projects and blog posts | [projects](src/content/projects/) and [blog](src/content/blog/) |
| Navigation, blog introduction, contact text and interface labels | [ui.ts](src/i18n/ui.ts) |
| Colours, typography, spacing and motion | [global.css](src/styles/global.css) |

The files in [src/pages](src/pages/) define the routes. Each page passes its language to a shared template in [src/views](src/views/). The [base layout](src/layouts/Base.astro) provides the header, footer, theme and page metadata.

## Add a post or project

Use a lowercase filename with hyphens. The filename becomes the last part of the URL. For translations, set `lang` to match the folder and use the same `translationKey` for both versions. Use Swiss spelling in German.

### Blog post

Create `src/content/blog/en/field-notes.md` with the following structure.

```md
---
title: Field notes
date: 2026-12-23
stream: log
lang: en
translationKey: field-notes
summary: Notes from a day in the field.
draft: true
---

Write the post here.
```

Use `log` for a short entry or `article` for a longer piece. A post can appear in just one language. In that case, the language switch opens the other language’s blog index. The [English RSS feed](https://noahnydegger.com/rss.xml) and [German RSS feed](https://noahnydegger.com/de/rss.xml) update with each build.

### Research project

Start from the existing [English](src/content/projects/en/phd.md) and [German](src/content/projects/de/phd.md) project files. Give the pair a new `translationKey`. The `summary` appears on project cards and at the top of the project page.

Set `status` to `ongoing` or `finished`. Ongoing projects appear first. Within each group, higher `order` values come first. The homepage shows up to two ongoing projects.

See [content.config.ts](src/content.config.ts) for all fields and defaults.

### Drafts and images

- Keep `draft: true` until an entry is ready. Remove it or set it to `false` to include the entry in the next production build. A future date does not delay publication.
- This repository is public. Anyone can read committed drafts. Keep private notes and original photos out of Git.
- Strip image metadata, resize photos to about 1600 pixels on the long side and use lowercase filenames with hyphens. Store edited copies in `src/assets/about/` or `src/assets/blog/`. In a post, use `![Description](../../../assets/blog/stream.jpg)`.
- When replacing the portrait, update both `public/noah.jpg` (800 × 800) and `public/noah.webp` (480 × 480).

## Check and publish

```sh
npm run build
npm run preview
```

Review both languages in light and dark mode at desktop and phone widths. Check that translations link to each other and drafts are absent from the preview.

**Every push to `main` triggers a production deployment.** Cloudflare builds the site and serves `dist/` through the `noahnydegger` Worker. There is no staging step. See [astro.config.mjs](astro.config.mjs) for routing and sitemap settings and [wrangler.jsonc](wrangler.jsonc) for deployment settings.
