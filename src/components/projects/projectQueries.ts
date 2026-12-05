import type { CollectionEntry } from 'astro:content';
import { featureFlags } from '../../siteConfig';
import { getOrderedVisibleEntries } from '../../utils/contentQueries';

/**
 * Returns projects filtered by `showHiddenProjects`,
 * sorted by explicit `order` ascending (with `featured` breaking ties).
 */
export async function getVisibleProjects(): Promise<CollectionEntry<'projects'>[]> {
  return getOrderedVisibleEntries('projects', featureFlags.showHiddenProjects);
}

/**
 * Returns featured projects for the home page curtains.
 */
export async function getFeaturedProjects(): Promise<CollectionEntry<'projects'>[]> {
  const projects = await getVisibleProjects();
  return projects.filter((project) => project.data.featured);
}
