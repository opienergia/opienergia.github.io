// Collezione delle guide (Astro 7, sintassi letta con Context7 il 07/12/2026).
// Le guide italiane stanno in src/content/guide/it, quella inglese (fase 6) in src/content/guide/en.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guide = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/guide' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['Normativa', 'Risparmio', 'Mercato', 'Regulation', 'Saving', 'Market']),
    lang: z.enum(['it', 'en']),
    draft: z.boolean().default(false),
  }),
});

export const collections = { guide };
