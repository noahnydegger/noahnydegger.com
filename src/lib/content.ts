import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Post = CollectionEntry<'blog'>;
export type Project = CollectionEntry<'projects'>;

const isLive = (draft: boolean) => import.meta.env.DEV || !draft;

/** The part of the file path after the language folder, e.g. "hello-world". */
export const slugOf = (entry: { id: string }) => entry.id.replace(/^(en|de)\//, '');

export async function getPosts(lang: Lang): Promise<Post[]> {
  const all = await getCollection('blog', ({ data }) => data.lang === lang && isLive(data.draft));
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getProjects(lang: Lang): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => data.lang === lang && isLive(data.draft));
  return all.sort((a, b) => {
    if (a.data.status !== b.data.status) return a.data.status === 'ongoing' ? -1 : 1;
    return b.data.order - a.data.order;
  });
}

/** Find the same post or project in the other language. */
export async function findTranslation<C extends 'blog' | 'projects'>(collection: C, key: string | undefined, lang: Lang) {
  if (!key) return undefined;
  const all = await getCollection(collection);
  return all.find((e) => e.data.translationKey === key && e.data.lang === lang && isLive(e.data.draft));
}

export function readingTime(body: string | undefined): number {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
