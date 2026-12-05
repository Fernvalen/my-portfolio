import type { CollectionEntry } from 'astro:content';
import { siteConfig } from '@site-config';
import { getOrderedVisibleEntries } from '../../utils/contentQueries';

/**
 * Returns projects filtered by `showHiddenProjects`,
 * sorted by explicit `order` ascending (with `featured` breaking ties).
 */
export async function getVisibleProjects(): Promise<CollectionEntry<'projects'>[]> {
  return getOrderedVisibleEntries('projects', siteConfig.features.showHiddenProjects);
}

/**
 * Returns featured projects for the home page curtains.
 */
export async function getFeaturedProjects(): Promise<CollectionEntry<'projects'>[]> {
  const projects = await getVisibleProjects();
  return projects.filter((project) => project.data.featured);
}
