// ============================================================================
// 1. Site Identity, Copy & Layout
// ============================================================================

export const siteConfig: SiteConfig = {
  name: "Fernando Valenzuela Jr.",
  title: "Fernando Valenzuela Jr. | Technology Leader & Quality Architect",
  description: "AI-Driven Quality Engineering, Product Ownership & Application Delivery portfolio by Fernando Valenzuela Jr.",
  author: "Fernando Valenzuela Jr.",
  siteUrl: "https://fernvalen.github.io/my-portfolio",
  roles: [
    "QA/QE Engineer & Architect",
    "Product Owner",
    "Development & Delivery Manager",
  ],
  heroBio: "Specializing in Enterprise TCoE Governance, AI-Driven Quality Engineering harnesses, and resilient Cloud Application Delivery at scale.",
  socials: {
    email: "fernvalenjr@gmail.com",
    github: "https://github.com/fernvalen",
    linkedin: "https://www.linkedin.com/in/fernando-valenzuela-jr",
  },
  homeLayout: [
    { key: 'hero', navLabel: 'Home' },
    { key: 'about', navLabel: 'About', sectionId: 'about' },
    { key: 'projects-initiatives', navLabel: 'Projects', sectionId: 'projects' },
    { key: 'projects-expertise', sectionId: 'projects' },
    { key: 'contact', navLabel: 'Contact', sectionId: 'contact' },
  ],
  standaloneNavItems: [
    { key: 'blog', label: 'Blog', href: '/blog', insertBefore: 'contact' },
  ],
};

// ============================================================================
// 2. Feature Flags
// ============================================================================

export const featureFlags: FeatureFlags = {
  showHiddenPosts: import.meta.env.DEV,
  showHiddenProjects: import.meta.env.DEV,
  showHiddenExpertise: import.meta.env.DEV,
  showHiddenCareer: import.meta.env.DEV,
  showHomeAnimations: import.meta.env.DEV,
  homeSections: {
    about: import.meta.env.DEV,
    projects: import.meta.env.DEV,
    contact: import.meta.env.DEV,
  },
};

// ============================================================================
// 3. Maintenance & Lockouts
// ============================================================================

export const maintenanceConfig: MaintenanceConfig = {
  siteUnderMaintenance: false,
  pagesComingSoon: {
    home: false,
    about: false,
    projects: true,
    blog: false,
    contact: false,
  },
  bypassInDev: import.meta.env.DEV,
  maintenanceMessage: "🔧 Site Under Maintenance: We're performing scheduled upgrades. Check back soon!",
  comingSoonMessage: "🚧 Coming Soon: We're polishing this section. Check back soon!",
};

// ============================================================================
// 4. Theme
// ============================================================================

export const themeConfig: ThemeConfig = {
  activeTheme: 'dev-dark',
  showPicker: import.meta.env.DEV,
};

// ============================================================================
// 5. Type Definitions
// ============================================================================

export type PageKey = 'home' | 'about' | 'projects' | 'blog' | 'contact';

export type HomeSectionId = Exclude<PageKey, 'home' | 'blog'>;

export type HomeCurtainKey =
  | 'about'
  | 'projects-initiatives'
  | 'projects-expertise'
  | 'contact';

export type HomeSectionKey = 'hero' | HomeCurtainKey;

export type ThemeKey =
  | 'ember'
  | 'dev-dark'
  | 'editorial-dark'
  | 'crisp-light'
  | 'warm-light';

export interface HomeSectionEntry {
  key: HomeSectionKey;
  /** Omit `navLabel` when a section should appear on Home without a navbar link. */
  navLabel?: string;
  sectionId?: HomeSectionId;
  /** Quick toggle to hide/remove a section without deleting its entry (default: true). */
  enabled?: boolean;
}

export interface StandaloneNavItem {
  key: PageKey;
  label: string;
  href: string;
  insertBefore?: HomeSectionKey;
}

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
  roles: string[];
  heroBio: string;
  socials: SocialLinks;
  homeLayout: HomeSectionEntry[];
  standaloneNavItems: StandaloneNavItem[];
}

export interface FeatureFlags {
  /** Set to true (e.g. during local dev) to preview posts with `hidden: true` in frontmatter. */
  showHiddenPosts: boolean;
  /** Set to true (e.g. during local dev) to preview projects with `hidden: true` in frontmatter. */
  showHiddenProjects: boolean;
  /** Set to true (e.g. during local dev) to preview expertise entries with `hidden: true`. */
  showHiddenExpertise: boolean;
  /** Set to true (e.g. during local dev) to preview career entries with `hidden: true`. */
  showHiddenCareer: boolean;
  /** Enable home hero dog/role scroll choreography and stacked curtain animations. */
  showHomeAnimations: boolean;
  /** Controls visibility of each scrollable home section and its matching nav anchor link. */
  homeSections: Record<HomeSectionId, boolean>;
}

export interface MaintenanceConfig {
  siteUnderMaintenance: boolean;
  pagesComingSoon: Record<PageKey, boolean>;
  bypassInDev: boolean;
  maintenanceMessage: string;
  comingSoonMessage: string;
}

export interface ThemeConfig {
  /** Global default palette. */
  activeTheme: ThemeKey;
  /** Show floating live-preview theme picker (enabled in local dev by default). */
  showPicker: boolean;
}
