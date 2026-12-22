# noahnydegger.com

Personal website of Noah Nydegger, PhD student in hydrology at WSL and the University of Basel.
Built with [Astro](https://astro.build), served by Cloudflare. English at `/`, German at `/de/`.

## Everyday editing

| What | Where |
| --- | --- |
| Name, one-liner, "Now" line, links | `src/data/profile.ts` |
| CV entries | `src/data/cv.ts` |
| About story, research intro | `src/views/About.astro`, `src/views/Research.astro` |
| Projects | `src/content/projects/en/*.md` and `.../de/*.md` |
| Blog posts | `src/content/blog/en/*.md` and `.../de/*.md` |
| Interface words (menus, buttons) | `src/i18n/ui.ts` |
| Colours, fonts, spacing | `src/styles/global.css` |

### New blog post

Create `src/content/blog/en/my-post.md` (and `de/my-post.md` for the German version, same file name):

```md
---
title: What KNMI'23 means for the Rhine
date: 2027-01-15
stream: article        # article = polished, log = logbook
lang: en
translationKey: knmi-rhine   # same key in both languages
summary: One sentence shown in the list.
tags: [rhine, climate]
draft: true            # remove or set false to publish
---

Text in Markdown…
```

A post may exist in one language only; the language switch then leads to the other blog list.

### New project

Same idea in `src/content/projects/en/` and `de/` (see `phd.md`). `status` is `ongoing` or `finished`.

### Portrait

Replace `public/noah.jpg` (800 x 800) and `public/noah.webp` (480 x 480) with new square photos, keeping the file names.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

Every push to `main` is built and deployed by Cloudflare.
