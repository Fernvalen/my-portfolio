import {
  defineSiteConfig,
  type FeatureFlags,
  type MaintenanceConfig,
  type SiteConfig,
  type ThemeConfig,
} from '@site-engine/core/config/schema';

export const siteConfig: SiteConfig = defineSiteConfig({
  name: "__SITE_NAME__",
  title: "__SITE_NAME__ | Portfolio",
  description: "Personal portfolio and engineering notes by __SITE_NAME__.",
  author: "__SITE_NAME__",
  siteUrl: "https://__FIREBASE_PROJECT__.web.app",
  footerText: "Built with modern Astro.",
  roles: ["Software Engineer", "Architect"],
  heroBio: "Building resilient systems and thoughtful developer experiences.",
  hero: {
    primaryCtaLabel: "About Me",
    secondaryCtaLabel: "Explore Projects",
  },
  socials: {
    email: "hello@example.com",
    github: "https://github.com/example",
    linkedin: "https://www.linkedin.com/in/example",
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
        eyebrow: "Overview",
        heading: "About __SITE_NAME__",
        lead: "Update this summary in src/siteConfig.ts.",
        ctaLabel: "View Full Profile",
        ctaHref: "/about",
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
        heading: "Get in Touch",
        lead: "Reach out for collaborations or consulting.",
        sectionClass: "home-section--contact",
      },
    },
  ],
  standaloneNavItems: [
    { key: 'blog', label: 'Blog', href: '/blog', insertBefore: 'contact' },
  ],
  homeSectionsCopy: {
    about: {
      eyebrow: "Overview",
      heading: "About __SITE_NAME__",
      lead: "Update this summary in src/siteConfig.ts.",
      ctaLabel: "View Full Profile",
      comingSoonBadge: "Coming Soon",
    },
    projectsInitiatives: { eyebrow: "Projects", heading: "Featured Work" },
    projectsExpertise: { eyebrow: "Expertise", heading: "Core Capabilities" },
    contact: { eyebrow: "Connect", heading: "Get in Touch", lead: "Reach out anytime." },
  },
  pages: {
    about: {
      title: "About | __SITE_NAME__",
      eyebrow: "PROFILE",
      subtitle: "Software Engineer & Architect",
      bio: "Building resilient systems.",
      metrics: [{ num: "10+", label: "Years Exp." }],
      resumeUrl: "/resume.pdf",
      resumeLabel: "Download Resume",
      contactLabel: "Get in Touch",
      coreDomains: { eyebrow: "CORE DOMAINS", heading: "Specializations" },
      trackRecord: { eyebrow: "TRACK RECORD", heading: "Experience" },
      sections: [
        { type: 'expertise-grid', eyebrow: "CORE DOMAINS", heading: "Specializations", variant: 'list', featuredOnly: false },
        { type: 'career-timeline', eyebrow: "TRACK RECORD", heading: "Experience" },
      ],
    },
    blog: {
      title: "Blog | __SITE_NAME__",
      description: "Notes and case studies.",
      eyebrow: "NOTES",
      heading: "Articles & Case Studies",
      lead: "Engineering notes and write-ups.",
      postTitleSuffix: "Blog",
      backLabel: "← Back to Blog",
    },
    projects: {
      title: "Projects | __SITE_NAME__",
      description: "Selected projects.",
      heading: "Projects",
      lead: "A collection of recent work.",
    },
    contact: {
      title: "Contact | __SITE_NAME__",
      description: "Contact __SITE_NAME__.",
      heading: "Get in Touch",
      lead: "Reach out anytime.",
    },
  },
});

export const featureFlags: FeatureFlags = {
  showHiddenPosts: import.meta.env.DEV,
  showHiddenProjects: import.meta.env.DEV,
  showHiddenExpertise: import.meta.env.DEV,
  showHiddenCareer: import.meta.env.DEV,
  showHomeAnimations: false,
  homeSections: { about: true, projects: false, contact: true },
};

export const maintenanceConfig: MaintenanceConfig = {
  siteUnderMaintenance: false,
  pagesComingSoon: { home: false, about: false, projects: false, blog: false, contact: false },
  bypassInDev: import.meta.env.DEV,
  maintenanceMessage: "Site under maintenance. Check back soon!",
  comingSoonMessage: "Coming soon!",
};

export const themeConfig: ThemeConfig = {
  activeTheme: 'dev-dark',
  showPicker: import.meta.env.DEV,
  tokens: {},
};
