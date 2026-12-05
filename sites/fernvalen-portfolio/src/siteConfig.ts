import {
  defineSiteConfig,
  type FeatureFlags,
  type MaintenanceConfig,
  type SiteConfig,
  type ThemeConfig,
} from '@site-engine/core/config/schema';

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

