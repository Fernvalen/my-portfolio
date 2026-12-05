export type PageKey = 'home' | 'about' | 'projects' | 'blog' | 'contact';

export type HomeSectionId = Exclude<PageKey, 'home' | 'blog'>;

export interface NavItem {
  key: PageKey;
  label: string;
  href: string;
  sectionId?: HomeSectionId;
}

export interface SocialLinks {
  email: string;
  github: string;
  linkedin: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  author: string;
  siteUrl: string;
  socials: SocialLinks;
  navItems: NavItem[];
}

export interface MaintenanceConfig {
  siteUnderMaintenance: boolean;
  pagesComingSoon: Record<PageKey, boolean>;
  bypassInDev: boolean;
  maintenanceMessage: string;
  comingSoonMessage: string;
}

export const siteConfig: SiteConfig = {
  name: "Fernando Valenzuela Jr.",
  title: "Fernando Valenzuela Jr. | Technology Leader & Quality Architect",
  description: "AI-Driven Quality Engineering, Product Ownership & Application Delivery portfolio by Fernando Valenzuela Jr.",
  author: "Fernando Valenzuela Jr.",
  siteUrl: "https://fernvalen.github.io/my-portfolio",
  socials: {
    email: "fernvalenjr@gmail.com",
    github: "https://github.com/fernvalen",
    linkedin: "https://www.linkedin.com/in/fernando-valenzuela-jr",
  },
  navItems: [
    { key: 'home', label: 'Home', href: '/home' },
    { key: 'about', label: 'About', href: '/home#about', sectionId: 'about' },
    { key: 'projects', label: 'Projects', href: '/home#projects', sectionId: 'projects' },
    { key: 'blog', label: 'Blog', href: '/blog' },
    { key: 'contact', label: 'Contact', href: '/home#contact', sectionId: 'contact' },
  ],
};

export const maintenanceConfig: MaintenanceConfig = {
  // Set to true to lock down the entire site
  siteUnderMaintenance: false,

  // Enable/disable coming-soon mode for specific pages
  pagesComingSoon: {
    home: false,
    about: false,
    projects: true,
    blog: false,
    contact: false,
  },

  // Allow local dev previews of locked pages; set false to test prod lockouts
  bypassInDev: import.meta.env.DEV,

  // Custom messaging
  maintenanceMessage: "🔧 Site Under Maintenance: We're performing scheduled upgrades. Check back soon!",
  comingSoonMessage: "🚧 Coming Soon: We're polishing this section. Check back soon!",
};

export interface FeatureFlags {
  /** Set to true (e.g. during local dev) to preview posts with `hidden: true` in frontmatter. */
  showHiddenPosts: boolean;
  /** Set to true (e.g. during local dev) to preview projects with `hidden: true` in frontmatter. */
  showHiddenProjects: boolean;
  /** Enable home hero dog/role scroll choreography and stacked curtain animations. */
  enableHomeAnimations: boolean;
  /** Controls visibility of each scrollable home section and its matching nav anchor link. */
  homeSections: Record<HomeSectionId, boolean>;
}

export const featureFlags: FeatureFlags = {
  showHiddenPosts: import.meta.env.DEV,
  showHiddenProjects: import.meta.env.DEV,
  enableHomeAnimations: import.meta.env.DEV,
  homeSections: {
    about: import.meta.env.DEV,
    projects: import.meta.env.DEV,
    contact: import.meta.env.DEV,
  },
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
  return featureFlags.homeSections[sectionId];
}

export type ThemeKey =
  | 'ember'
  | 'dev-dark'
  | 'editorial-dark'
  | 'crisp-light'
  | 'warm-light';

export interface ThemeConfig {
  /** Global default palette. Current ember theme is the default. */
  activeTheme: ThemeKey;
  /** Show floating live-preview theme picker (enabled in local dev by default). */
  showPicker: boolean;
}

export const themeConfig: ThemeConfig = {
  activeTheme: 'dev-dark',
  showPicker: import.meta.env.DEV,
};