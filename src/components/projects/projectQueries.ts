import { getCollection, type CollectionEntry } from 'astro:content';
import { featureFlags } from '../../siteConfig';

/**
 * Returns projects filtered by `showHiddenProjects`,
 * sorted by explicit `order` ascending (with `featured` breaking ties).
 */
export async function getVisibleProjects(): Promise<CollectionEntry<'projects'>[]> {
  const projects = await getCollection('projects', ({ data }) => {
    return featureFlags.showHiddenProjects || !data.hidden;
  });

  return projects.sort((a, b) => {
    const orderDiff = a.data.order - b.data.order;
    if (orderDiff !== 0) return orderDiff;
    return a.data.featured === b.data.featured ? 0 : a.data.featured ? -1 : 1;
  });
}

/**
 * Returns featured projects for the home page curtains.
 */
export async function getFeaturedProjects(): Promise<CollectionEntry<'projects'>[]> {
  const projects = await getVisibleProjects();
  return projects.filter((project) => project.data.featured);
}
