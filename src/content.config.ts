import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    topics: z.array(z.string()),
    lastUpdated: z.string(),
    infobox: z
      .object({
        image: z.string().optional(),
        caption: z.string().optional(),
        facts: z.record(z.string(), z.string()),
      })
      .optional(),
  }),
});

export const collections = { articles };
