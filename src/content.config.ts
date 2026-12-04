import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      pubDate: z.coerce.date(),
      description: z.string(),
      author: z.string().default('Fernando Valenzuela Jr.'),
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

export const collections = { blog };
