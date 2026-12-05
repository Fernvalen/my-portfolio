import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

export function createCollections(contentRoot = './src/content') {
  const blog = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: `${contentRoot}/blog` }),
    schema: ({ image }) =>
      z.object({
        title: z.string(),
        pubDate: z.coerce.date(),
        description: z.string(),
        author: z.string().optional(),
        tags: z.array(z.string()).default([]),
        entryType: z.enum(['case-study', 'thought']).default('thought'),
        growthStage: z
          .enum(['side-quest', 'grinding', 'dungeon-run', 'boss-fight', 'legendary-loot'])
          .default('side-quest'),
        featured: z.boolean().default(false),
        hidden: z.boolean().default(false),
        readingTime: z.string().optional(),
        cover: z
          .object({
            src: image(),
            alt: z.string(),
          })
          .optional(),
        questMeta: z
          .object({
            domain: z.string(),
            outcome: z.string(),
            loadout: z.array(z.string()).default([]),
          })
          .optional(),
      }),
  });

  const projects = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: `${contentRoot}/projects` }),
    schema: ({ image }) =>
      z.object({
        title: z.string(),
        eyebrow: z.string(),
        summary: z.string(),
        tags: z.array(z.string()).default([]),
        featured: z.boolean().default(false),
        order: z.number().default(99),
        hidden: z.boolean().default(false),
        status: z.enum(['active', 'archived', 'prototype']).default('active'),
        repoUrl: z.string().url().optional(),
        liveUrl: z.string().url().optional(),
        caseStudySlug: z.string().optional(),
        targetPage: z.enum(['blog', 'projects']).default('projects'),
        cta: z.string().default('View Source'),
        cover: z
          .object({
            src: image(),
            alt: z.string(),
          })
          .optional(),
      }),
  });

  const expertise = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: `${contentRoot}/expertise` }),
    schema: z.object({
      title: z.string(),
      aboutTitle: z.string().optional(),
      summary: z.string(),
      description: z.string(),
      tags: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      order: z.number().default(99),
      hidden: z.boolean().default(false),
    }),
  });

  const career = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: `${contentRoot}/career` }),
    schema: z.object({
      role: z.string(),
      context: z.string(),
      summary: z.string(),
      badge: z.string(),
      order: z.number().default(99),
      hidden: z.boolean().default(false),
    }),
  });

  return { blog, projects, expertise, career };
}
