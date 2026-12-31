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

const projects = defineCollection({
  loader: glob({ base: './src/content/projects/en', pattern: '*.md' }),
  schema: ({ image }) =>
    z
      .strictObject({
        title: z.string(),
        summary: z.string(),
        stack: z.array(z.string()).min(1),
        repo: z.url().optional(),
        demo: z.url().optional(),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        featured: z.boolean().default(false),
        order: z.number().int(),
        status: z.enum(['live', 'in-progress']),
      })
      .superRefine(({ status, repo, cover, coverAlt }, context) => {
        const need = (field: string, reason: string) =>
          context.addIssue({ code: 'custom', path: [field], message: `Required ${reason}` });
        if (status === 'live' && !repo) need('repo', 'when status is "live"');
        if (status === 'live' && !cover) need('cover', 'when status is "live"');
        if (cover && !coverAlt) need('coverAlt', 'when there is a cover');
      }),
});

const projectsPt = defineCollection({
  loader: glob({ base: './src/content/projects/pt', pattern: '*.md' }),
  schema: z.strictObject({
    title: z.string(),
    summary: z.string(),
    coverAlt: z.string().optional(),
  }),
});

export const collections = { services, servicesPt, projects, projectsPt };
