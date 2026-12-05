import type { CollectionEntry } from 'astro:content';
import { featureFlags } from '@site-config';
import { getOrderedVisibleEntries } from '../../utils/contentQueries';

/**
 * Returns career highlights filtered by `showHiddenCareer`,
 * sorted by explicit `order` ascending.
 */
export async function getVisibleCareerHighlights(): Promise<CollectionEntry<'career'>[]> {
  return getOrderedVisibleEntries('career', featureFlags.showHiddenCareer);
}
