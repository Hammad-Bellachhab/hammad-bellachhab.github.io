import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  escritos: defineCollection({
    loader: glob({ base: './escritos', pattern: '**/*.md' }),
    schema: z.object({
      titulo: z.string(),
      fecha: z.coerce.date(),
      resumen: z.string(),
      borrador: z.boolean().default(false),
    }),
  }),
};
