import { z } from 'astro/zod';
import {
  pageSectionConfigSchema,
  type PageSectionConfig,
} from '../components/sections/sectionTypes';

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

export type PageKey = z.infer<typeof pageKeySchema>;
export type HomeSectionId = z.infer<typeof homeSectionIdSchema>;
export type HomeCurtainKey = z.infer<typeof homeCurtainKeySchema>;
export type HomeSectionKey = z.infer<typeof homeSectionKeySchema>;
export type ThemeKey = z.infer<typeof themeKeySchema>;

export interface HomeSectionEntry {
  key: HomeSectionKey;
  navLabel?: string;
  sectionId?: HomeSectionId;
  enabled?: boolean;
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
  showHiddenPosts: boolean;
  showHiddenProjects: boolean;
  showHiddenExpertise: boolean;
  showHiddenCareer: boolean;
  showHomeAnimations: boolean;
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
  activeTheme: ThemeKey;
  showPicker: boolean;
  tokens?: Record<string, string>;
}

export interface TenantConfigModule {
  siteConfig: SiteConfig;
  featureFlags: FeatureFlags;
  maintenanceConfig: MaintenanceConfig;
  themeConfig: ThemeConfig;
}
