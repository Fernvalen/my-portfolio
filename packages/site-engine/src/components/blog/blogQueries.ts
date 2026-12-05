import { getCollection, type CollectionEntry } from 'astro:content';
import { siteConfig } from '@site-config';

/**
 * Returns blog posts filtered by the `showHiddenPosts` feature flag,
 * sorted newest-first (with `featured` breaking ties on the same date).
 */
export async function getVisibleBlogPosts(): Promise<CollectionEntry<'blog'>[]> {
  const posts = await getCollection('blog', ({ data }) => {
    return siteConfig.features.showHiddenPosts || !data.hidden;
  });

  return posts.sort((a, b) => {
    const dateDiff =
      new Date(b.data.pubDate).getTime() - new Date(a.data.pubDate).getTime();
    if (dateDiff !== 0) return dateDiff;
    return a.data.featured === b.data.featured ? 0 : a.data.featured ? -1 : 1;
  });
}
