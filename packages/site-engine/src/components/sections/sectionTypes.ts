import { z } from 'astro/zod';

export const richTextSectionSchema = z.object({
  type: z.literal('rich-text'),
  id: z.string().optional(),
  curtainKey: z.enum(['about', 'projects-initiatives', 'projects-expertise', 'contact']).optional(),
  eyebrow: z.string(),
  heading: z.string(),
  lead: z.string(),
  ctaLabel: z.string().optional(),
  ctaHref: z.string().optional(),
  comingSoonPageKey: z.enum(['home', 'about', 'projects', 'blog', 'contact']).optional(),
  comingSoonBadge: z.string().optional(),
});

export const projectGridSectionSchema = z.object({
  type: z.literal('project-grid'),
  id: z.string().optional(),
  curtainKey: z.enum(['about', 'projects-initiatives', 'projects-expertise', 'contact']).optional(),
  eyebrow: z.string(),
  heading: z.string(),
  variant: z.enum(['home-teaser', 'full']).default('full'),
  featuredOnly: z.boolean().default(false),
});

export const expertiseGridSectionSchema = z.object({
  type: z.literal('expertise-grid'),
  id: z.string().optional(),
  curtainKey: z.enum(['about', 'projects-initiatives', 'projects-expertise', 'contact']).optional(),
  eyebrow: z.string(),
  heading: z.string(),
  variant: z.enum(['single-card', 'grid', 'list']).default('grid'),
  featuredOnly: z.boolean().default(false),
});

export const careerTimelineSectionSchema = z.object({
  type: z.literal('career-timeline'),
  id: z.string().optional(),
  curtainKey: z.enum(['about', 'projects-initiatives', 'projects-expertise', 'contact']).optional(),
  eyebrow: z.string(),
  heading: z.string(),
});

export const contactSectionSchema = z.object({
  type: z.literal('contact'),
  id: z.string().optional(),
  curtainKey: z.enum(['about', 'projects-initiatives', 'projects-expertise', 'contact']).optional(),
  eyebrow: z.string(),
  heading: z.string(),
  lead: z.string().optional(),
  sectionClass: z.string().optional(),
});

export const pageSectionConfigSchema = z.discriminatedUnion('type', [
  richTextSectionSchema,
  projectGridSectionSchema,
  expertiseGridSectionSchema,
  careerTimelineSectionSchema,
  contactSectionSchema,
]);

export type RichTextSectionConfig = z.infer<typeof richTextSectionSchema>;
export type ProjectGridSectionConfig = z.infer<typeof projectGridSectionSchema>;
export type ExpertiseGridSectionConfig = z.infer<typeof expertiseGridSectionSchema>;
export type CareerTimelineSectionConfig = z.infer<typeof careerTimelineSectionSchema>;
export type ContactSectionConfig = z.infer<typeof contactSectionSchema>;
export type PageSectionConfig = z.infer<typeof pageSectionConfigSchema>;
