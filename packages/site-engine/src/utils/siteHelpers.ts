import {
  maintenanceConfig,
  siteConfig,
} from '@site-config';
import type {
  FeaturesConfig,
  HomeSectionEntry,
  HomeSectionId,
  HomeSectionKey,
  NavItem,
  PageKey,
} from '../config/schema';

type HomeSectionFeatureKey = keyof Pick<
  FeaturesConfig,
  'showHomeAbout' | 'showHomeProjects' | 'showHomeContact'
>;

const HOME_SECTION_FEATURE_MAP: Record<HomeSectionId, HomeSectionFeatureKey> = {
  about: 'showHomeAbout',
  projects: 'showHomeProjects',
  contact: 'showHomeContact',
};

export function isSiteUnderMaintenance(): boolean {
  return maintenanceConfig.siteUnderMaintenance && !maintenanceConfig.bypassInDev;
}

export function isPageComingSoon(pageKey: PageKey): boolean {
  return maintenanceConfig.pagesComingSoon[pageKey] && !maintenanceConfig.bypassInDev;
}

export function isHomeSectionVisible(sectionId: HomeSectionId): boolean {
  if (isSiteUnderMaintenance() || isPageComingSoon('home')) {
    return false;
  }
  return siteConfig.features[HOME_SECTION_FEATURE_MAP[sectionId]];
}

/**
 * Validates `siteConfig.homeLayout` invariants:
 * 1. `hero` must be the first entry and enabled.
 * 2. `contact` (when present) must be the last entry.
 * 3. Section keys must be unique.
 */
export function validateHomeLayout(entries: HomeSectionEntry[] = siteConfig.homeLayout): void {
  if (!entries.length || entries[0].key !== 'hero' || entries[0].enabled === false) {
    throw new Error('siteConfig.homeLayout validation failed: "hero" must be the first enabled entry.');
  }

  const contactIndex = entries.findIndex((entry) => entry.key === 'contact');
  if (contactIndex !== -1 && contactIndex !== entries.length - 1) {
    throw new Error('siteConfig.homeLayout validation failed: "contact" must be the last entry.');
  }

  const seen = new Set<HomeSectionKey>();
  for (const entry of entries) {
    if (seen.has(entry.key)) {
      throw new Error(`siteConfig.homeLayout validation failed: duplicate key "${entry.key}".`);
    }
    seen.add(entry.key);
  }
}

/**
 * Returns enabled and visible home curtains in their configured order (excluding `hero`).
 */
export function getOrderedHomeCurtains(): HomeSectionEntry[] {
  validateHomeLayout();
  return siteConfig.homeLayout.filter((entry) => {
    if (entry.key === 'hero' || entry.enabled === false) return false;
    return entry.sectionId ? isHomeSectionVisible(entry.sectionId) : true;
  });
}

/**
 * Derives the top navigation items from `siteConfig.homeLayout` and `standaloneNavItems`.
 */
export function getNavItems(): NavItem[] {
  validateHomeLayout();
  const siteMaintenance = isSiteUnderMaintenance();
  const items: NavItem[] = [];

  for (const entry of siteConfig.homeLayout) {
    for (const extra of siteConfig.standaloneNavItems) {
      if (extra.insertBefore === entry.key && !siteMaintenance) {
        items.push({ key: extra.key, label: extra.label, href: extra.href });
      }
    }

    if (!entry.navLabel || entry.enabled === false) continue;

    if (entry.key === 'hero') {
      items.push({ key: 'home', label: entry.navLabel, href: '/' });
      continue;
    }

    if (entry.sectionId && isHomeSectionVisible(entry.sectionId)) {
      items.push({
        key: entry.sectionId,
        label: entry.navLabel,
        href: `/#${entry.sectionId}`,
        sectionId: entry.sectionId,
      });
    }
  }

  for (const extra of siteConfig.standaloneNavItems) {
    if (!extra.insertBefore && !siteMaintenance) {
      items.push({ key: extra.key, label: extra.label, href: extra.href });
    }
  }

  return items;
}
