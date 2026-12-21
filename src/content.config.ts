import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts live in src/content/blog/en and src/content/blog/de.
// A post and its translation share the same `translationKey`.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    stream: z.enum(['article', 'log']),
    lang: z.enum(['en', 'de']),
    summary: z.string().optional(),
    tags: z.array(z.string()).default([]),
    translationKey: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Projects live in src/content/projects/en and src/content/projects/de.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    lang: z.enum(['en', 'de']),
    summary: z.string(),
    status: z.enum(['ongoing', 'finished']),
    years: z.string(),
    order: z.number().default(0),
    collaborators: z.array(z.string()).default([]),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    translationKey: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, projects };
