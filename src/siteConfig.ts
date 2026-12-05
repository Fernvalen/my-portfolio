import { z } from 'astro/zod';
import {
  pageSectionConfigSchema,
  type PageSectionConfig,
} from './components/sections/sectionTypes';

// ============================================================================
// 1. Zod Schemas & Config Helper
// ============================================================================

export const pageKeySchema = z.enum(['home', 'about', 'projects', 'blog', 'contact']);
export const homeSectionIdSchema = z.enum(['about', 'projects', 'contact']);
export const homeCurtainKeySchema = z.enum([
  'about',
  'projects-initiatives',
  'projects-expertise',
  'contact',
]);
export const homeSectionKeySchema = z.enum([
  'hero',
  'about',
  'projects-initiatives',
  'projects-expertise',
  'contact',
]);
export const themeKeySchema = z.enum([
  'ember',
  'dev-dark',
  'editorial-dark',
  'crisp-light',
  'warm-light',
]);

export const siteConfigSchema = z.object({
  name: z.string(),
  title: z.string(),
  description: z.string(),
  author: z.string(),
  siteUrl: z.string().url(),
  footerText: z.string(),
  roles: z.array(z.string()).min(1),
  heroBio: z.string(),
  hero: z.object({
    primaryCtaLabel: z.string(),
    secondaryCtaLabel: z.string(),
  }),
  socials: z.object({
    email: z.string().email(),
    github: z.string().url(),
    linkedin: z.string().url(),
  }),
  homeLayout: z.array(
    z.object({
      key: homeSectionKeySchema,
      navLabel: z.string().optional(),
      sectionId: homeSectionIdSchema.optional(),
      enabled: z.boolean().optional(),
      section: pageSectionConfigSchema.optional(),
    })
  ),
  standaloneNavItems: z.array(
    z.object({
      key: pageKeySchema,
      label: z.string(),
      href: z.string(),
      insertBefore: homeSectionKeySchema.optional(),
    })
  ),
  homeSectionsCopy: z.object({
    about: z.object({
      eyebrow: z.string(),
      heading: z.string(),
      lead: z.string(),
      ctaLabel: z.string(),
      comingSoonBadge: z.string(),
    }),
    projectsInitiatives: z.object({
      eyebrow: z.string(),
      heading: z.string(),
    }),
    projectsExpertise: z.object({
      eyebrow: z.string(),
      heading: z.string(),
    }),
    contact: z.object({
      eyebrow: z.string(),
      heading: z.string(),
      lead: z.string(),
    }),
  }),
  pages: z.object({
    about: z.object({
      title: z.string(),
      eyebrow: z.string(),
      subtitle: z.string(),
      bio: z.string(),
      metrics: z.array(z.object({ num: z.string(), label: z.string() })),
      resumeUrl: z.string(),
      resumeLabel: z.string(),
      contactLabel: z.string(),
      coreDomains: z.object({ eyebrow: z.string(), heading: z.string() }),
      trackRecord: z.object({ eyebrow: z.string(), heading: z.string() }),
      sections: z.array(pageSectionConfigSchema),
    }),
    blog: z.object({
      title: z.string(),
      description: z.string(),
      eyebrow: z.string(),
      heading: z.string(),
      lead: z.string(),
      postTitleSuffix: z.string(),
      backLabel: z.string(),
    }),
    projects: z.object({
      title: z.string(),
      description: z.string(),
      heading: z.string(),
      lead: z.string(),
    }),
    contact: z.object({
      title: z.string(),
      description: z.string(),
      heading: z.string(),
      lead: z.string(),
    }),
  }),
});

export function defineSiteConfig(config: SiteConfig): SiteConfig {
  return siteConfigSchema.parse(config);
}

// ============================================================================
// 2. Site Identity, Copy & Layout
// ============================================================================

export const siteConfig: SiteConfig = defineSiteConfig({
  name: "Fernando Valenzuela Jr.",
  title: "Fernando Valenzuela Jr. | Technology Leader & Quality Architect",
  description: "AI-Driven Quality Engineering, Product Ownership & Application Delivery portfolio by Fernando Valenzuela Jr.",
  author: "Fernando Valenzuela Jr.",
  siteUrl: "https://fernvalen-portfolio.web.app",
  footerText: "Built with modern Astro.",
  roles: [
    "QA/QE Engineer & Architect",
    "Product Owner",
    "Development & Delivery Manager",
  ],
  heroBio: "Specializing in Enterprise TCoE Governance, AI-Driven Quality Engineering harnesses, and resilient Cloud Application Delivery at scale.",
  hero: {
    primaryCtaLabel: "View Executive Profile",
    secondaryCtaLabel: "Explore Projects",
  },
  socials: {
    email: "fernvalenjr@gmail.com",
    github: "https://github.com/fernvalen",
    linkedin: "https://www.linkedin.com/in/fernando-valenzuela-jr",
  },
  homeLayout: [
    { key: 'hero', navLabel: 'Home' },
    {
      key: 'about',
      navLabel: 'About',
      sectionId: 'about',
      section: {
        type: 'rich-text',
        id: 'about',
        curtainKey: 'about',
        eyebrow: "Executive Summary",
        heading: "Leading Quality & Delivery at Enterprise Scale",
        lead: "With 20+ years across Quality Engineering and Application Delivery, I build centralized Testing Centers of Excellence (TCoE), AI-assisted verification harnesses, and resilient cloud release pipelines that sustain 99.8% system availability.",
        ctaLabel: "View Full Career Timeline & Executive Profile",
        ctaHref: "/about",
        comingSoonPageKey: "about",
        comingSoonBadge: "Full Career Timeline Coming Soon",
      },
    },
    {
      key: 'projects-initiatives',
      navLabel: 'Projects',
      sectionId: 'projects',
      section: {
        type: 'project-grid',
        id: 'projects',
        curtainKey: 'projects-initiatives',
        eyebrow: "Projects & Tech Stack",
        heading: "Architecture Initiatives & Core Capabilities",
        variant: 'home-teaser',
        featuredOnly: true,
      },
    },
    {
      key: 'projects-expertise',
      sectionId: 'projects',
      section: {
        type: 'expertise-grid',
        curtainKey: 'projects-expertise',
        eyebrow: "Projects & Tech Stack",
        heading: "Core Architecture & Tech Stack",
        variant: 'single-card',
        featuredOnly: true,
      },
    },
    {
      key: 'contact',
      navLabel: 'Contact',
      sectionId: 'contact',
      section: {
        type: 'contact',
        id: 'contact',
        curtainKey: 'contact',
        eyebrow: "Connect",
        heading: "Start a Conversation",
        lead: "Open to executive technology leadership, quality architecture advisory, and AI engineering collaborations.",
        sectionClass: "home-section--contact",
      },
    },
  ],
  standaloneNavItems: [
    { key: 'blog', label: 'Blog', href: '/blog', insertBefore: 'contact' },
  ],
  homeSectionsCopy: {
    about: {
      eyebrow: "Executive Summary",
      heading: "Leading Quality & Delivery at Enterprise Scale",
      lead: "With 20+ years across Quality Engineering and Application Delivery, I build centralized Testing Centers of Excellence (TCoE), AI-assisted verification harnesses, and resilient cloud release pipelines that sustain 99.8% system availability.",
      ctaLabel: "View Full Career Timeline & Executive Profile",
      comingSoonBadge: "Full Career Timeline Coming Soon",
    },
    projectsInitiatives: {
      eyebrow: "Projects & Tech Stack",
      heading: "Architecture Initiatives & Core Capabilities",
    },
    projectsExpertise: {
      eyebrow: "Projects & Tech Stack",
      heading: "Core Architecture & Tech Stack",
    },
    contact: {
      eyebrow: "Connect",
      heading: "Start a Conversation",
      lead: "Open to executive technology leadership, quality architecture advisory, and AI engineering collaborations.",
    },
  },
  pages: {
    about: {
      title: "Executive Profile | Fernando Valenzuela Jr.",
      eyebrow: "EXECUTIVE PROFILE",
      subtitle: "Technology Leader & Quality Architect",
      bio: "Specializing in Enterprise TCoE Governance, AI-Driven Quality Engineering harnesses, and resilient Cloud Application Delivery at scale.",
      metrics: [
        { num: "20+", label: "Years Exp." },
        { num: "99.8%", label: "Availability" },
        { num: "TCoE", label: "Governance" },
        { num: "AI/QE", label: "Autonomous" },
      ],
      resumeUrl: "/resume.pdf",
      resumeLabel: "📄 Download Resume PDF",
      contactLabel: "Get in Touch",
      coreDomains: {
        eyebrow: "CORE DOMAINS",
        heading: "Architecture & Specializations 🛠️",
      },
      trackRecord: {
        eyebrow: "TRACK RECORD",
        heading: "Leadership & Delivery ⏱️",
      },
      sections: [
        {
          type: 'expertise-grid',
          eyebrow: "CORE DOMAINS",
          heading: "Architecture & Specializations 🛠️",
          variant: 'list',
          featuredOnly: false,
        },
        {
          type: 'career-timeline',
          eyebrow: "TRACK RECORD",
          heading: "Leadership & Delivery ⏱️",
        },
      ],
    },
    blog: {
      title: "Quest Log & Blog | Fernando Valenzuela Jr.",
      description: "Integrated architectural case studies and engineering thought stream—tracked by RPG quest stage.",
      eyebrow: "QUEST LOG & CODEX",
      heading: "Field Notes & Encounters",
      lead: "An integrated stream of thought logs, crafting techniques, and real-world encounters. All tracked by quest stages from early sparks to proven outcomes.",
      postTitleSuffix: "Quest Log",
      backLabel: "← Back to Quest Log",
    },
    projects: {
      title: "Projects | Fernando Valenzuela Jr.",
      description: "Explore engineering projects, testing frameworks, and enterprise architecture by Fernando Valenzuela Jr.",
      heading: "My Projects 💻",
      lead: "A collection of applications, architecture frameworks, and engineering tools I've built.",
    },
    contact: {
      title: "Contact | Fernando Valenzuela Jr.",
      description: "Connect with Fernando Valenzuela Jr. for executive consulting, advisory, quality engineering, and technical leadership opportunities.",
      heading: "Get in Touch ✉️",
      lead: "Feel free to reach out for leadership opportunities, architecture consultations, or collaborations.",
    },
  },
});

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
  tokens: {},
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
  /** Section definition rendered by PageBuilder on the home page. */
  section?: PageSectionConfig;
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
  footerText: string;
  roles: string[];
  heroBio: string;
  hero: {
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
  };
  socials: SocialLinks;
  homeLayout: HomeSectionEntry[];
  standaloneNavItems: StandaloneNavItem[];
  homeSectionsCopy: {
    about: {
      eyebrow: string;
      heading: string;
      lead: string;
      ctaLabel: string;
      comingSoonBadge: string;
    };
    projectsInitiatives: {
      eyebrow: string;
      heading: string;
    };
    projectsExpertise: {
      eyebrow: string;
      heading: string;
    };
    contact: {
      eyebrow: string;
      heading: string;
      lead: string;
    };
  };
  pages: {
    about: {
      title: string;
      eyebrow: string;
      subtitle: string;
      bio: string;
      metrics: Array<{ num: string; label: string }>;
      resumeUrl: string;
      resumeLabel: string;
      contactLabel: string;
      coreDomains: { eyebrow: string; heading: string };
      trackRecord: { eyebrow: string; heading: string };
      sections: PageSectionConfig[];
    };
    blog: {
      title: string;
      description: string;
      eyebrow: string;
      heading: string;
      lead: string;
      postTitleSuffix: string;
      backLabel: string;
    };
    projects: {
      title: string;
      description: string;
      heading: string;
      lead: string;
    };
    contact: {
      title: string;
      description: string;
      heading: string;
      lead: string;
    };
  };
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
  /** Optional per-client CSS custom property overrides (e.g. { '--accent-orange': '#10b981' }). */
  tokens?: Record<string, string>;
}
