import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    excerpt: z.string(),
    publishDate: z.string(),
    image: z.string(),
    category: z.string().optional().default("Founder Resources"),
    author: z.object({
      name: z.string(),
      image: z.string(),
    }),
  }),
});

export const collections = { blog };
