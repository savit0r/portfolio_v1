import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['completed', 'experimental', 'planned']),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    stack: z.array(z.string()).default([]),
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    problem: z.string().optional(),
    architecture: z.string().optional(),
    tradeoffs: z.string().optional(),
    outcomes: z.string().optional(),
    placeholder: z.boolean().default(false),
    updatedAt: z.coerce.date().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    status: z.enum(['reading', 'read', 'implemented', 'authored']),
    year: z.number().optional(),
    paperUrl: z.string().url().optional(),
    implementationUrl: z.string().url().optional(),
    summary: z.string(),
    notes: z.string().optional(),
    placeholder: z.boolean().default(false),
  }),
});

const lab = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/lab' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['completed', 'experimental', 'planned']),
    hypothesis: z.string().optional(),
    lesson: z.string().optional(),
    placeholder: z.boolean().default(false),
    updatedAt: z.coerce.date().optional(),
  }),
});

const books = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/books' }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    status: z.enum(['reading', 'read', 'planned']),
    note: z.string().optional(),
    coverImage: z.string().optional(),
    backImage: z.string().optional(),
    backBg: z.string().optional(),
    frontBg: z.string().optional(),
    fit: z.enum(['cover', 'contain']).default('contain'),
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { projects, blog, research, lab, books };
