import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const caseStudies = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/case-studies" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      tags: z.array(z.string()),
      meta: z.string().optional(),
      mainImage: image(),
      mainImageAlt: z.string(),
      /** dedicated homepage grid thumbnail — distinct from mainImage on the detail page */
      homeImage: image(),
      homeImageAlt: z.string(),
      /** controls homepage grid order, lower first; defaults to alphabetical by slug if omitted */
      order: z.number().optional(),
      /** true when the entry has its own page in src/pages/work/ instead of using the article template */
      customPage: z.boolean().optional(),
      /** true takes the project off the site (no home card, no page) while keeping its content here */
      hidden: z.boolean().optional(),
    }),
});

export const collections = { caseStudies };
