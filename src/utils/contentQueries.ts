import { getCollection, type CollectionEntry, type DataEntryMap } from 'astro:content';

type OrderedCollection = Exclude<keyof DataEntryMap, 'blog'>;

/**
 * Queries an ordered content collection (`projects`, `expertise`, `career`),
 * filters out hidden entries unless `includeHidden` is true, and sorts by
 * `order` ascending with `featured` breaking ties.
 */
export async function getOrderedVisibleEntries<C extends OrderedCollection>(
  collection: C,
  includeHidden: boolean
): Promise<CollectionEntry<C>[]> {
  const entries = await getCollection(collection, ({ data }) => {
    return includeHidden || !data.hidden;
  });

  return entries.sort((a, b) => {
    const orderDiff = a.data.order - b.data.order;
    if (orderDiff !== 0) return orderDiff;
    const aFeatured = 'featured' in a.data ? Boolean(a.data.featured) : false;
    const bFeatured = 'featured' in b.data ? Boolean(b.data.featured) : false;
    return aFeatured === bFeatured ? 0 : aFeatured ? -1 : 1;
  });
}
