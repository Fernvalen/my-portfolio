export type PageKey = 'home' | 'about' | 'projects' | 'blog' | 'contact';

export interface NavItem {
  key: PageKey | 'work' | 'stack';
  label: string;
  href: string;
  sectionId?: string;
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
  siteUnderConstruction: boolean;
  pagesUnderConstruction: Record<PageKey, boolean>;
  message: string;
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
    { key: 'work', label: 'Work', href: '/home#work', sectionId: 'work' },
    { key: 'stack', label: 'Stack', href: '/home#stack', sectionId: 'stack' },
    { key: 'blog', label: 'Blog', href: '/blog' },
    { key: 'contact', label: 'Contact', href: '/home#contact', sectionId: 'contact' },
  ],
};

export const maintenanceConfig: MaintenanceConfig = {
  // Set to true to lock down the entire site
  siteUnderConstruction: false,

  // Enable/disable maintenance mode for specific pages
  pagesUnderConstruction: {
    home: false,
    about: false,
    projects: true,
    blog: false,
    contact: false,
  },

  // Custom messaging
  message: "🚧 Under Construction: We're polishing this section. Check back soon!",
};

export interface FeatureFlags {
  /** Set to true (e.g. during local dev) to preview posts with `hidden: true` in frontmatter. */
  showHiddenPosts: boolean;
}

export const featureFlags: FeatureFlags = {
  showHiddenPosts: import.meta.env.DEV,
};