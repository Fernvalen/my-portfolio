import type { CollectionEntry } from 'astro:content';
import { siteConfig } from '@site-config';
import { getOrderedVisibleEntries } from '../../utils/contentQueries';

/**
 * Returns expertise domains filtered by `showHiddenExpertise`,
 * sorted by explicit `order` ascending (with `featured` breaking ties).
 */
export async function getVisibleExpertise(): Promise<CollectionEntry<'expertise'>[]> {
  return getOrderedVisibleEntries('expertise', siteConfig.features.showHiddenExpertise);
}

/**
 * Returns featured expertise domains for the home page curtain.
 */
export async function getFeaturedExpertise(): Promise<CollectionEntry<'expertise'>[]> {
  const items = await getVisibleExpertise();
  return items.filter((item) => item.data.featured);
}
