import { profile } from '../data/profile';
import { localePath, t, type Lang } from '../i18n/ui';
import { getPosts, slugOf } from './content';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function rss(lang: Lang, site: URL): Promise<Response> {
  const posts = await getPosts(lang);
  const items = posts
    .map((p) => {
      const url = new URL(localePath(lang, `/blog/${slugOf(p)}`), site).href;
      const kind = p.data.stream === 'log' ? t(lang, 'blog.logOne') : t(lang, 'blog.articleOne');
      return `<item><title>${esc(p.data.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${p.data.date.toUTCString()}</pubDate><category>${esc(kind)}</category>${p.data.summary ? `<description>${esc(p.data.summary)}</description>` : ''}</item>`;
    })
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(profile.name)} · Blog</title><link>${new URL(localePath(lang, '/blog'), site).href}</link><description>${esc(t(lang, 'blog.intro'))}</description><language>${lang === 'de' ? 'de-ch' : 'en'}</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
