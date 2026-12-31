import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** English files hold the shared fields; Portuguese files hold only translated text. */
const services = defineCollection({
  loader: glob({ base: './src/content/services/en', pattern: '*.md' }),
  schema: z.strictObject({
    title: z.string(),
    summary: z.string(),
    deliverables: z.array(z.string()).min(1),
    stack: z.array(z.string()).min(1),
    order: z.number().int(),
  }),
});

const servicesPt = defineCollection({
  loader: glob({ base: './src/content/services/pt', pattern: '*.md' }),
  schema: z.strictObject({
    title: z.string(),
    summary: z.string(),
    deliverables: z.array(z.string()).min(1),
  }),
});

export const collections = { services, servicesPt };
