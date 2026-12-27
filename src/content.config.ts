import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blogSchema = z.object({
    published: z.boolean().default(false),
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
});

const blog = defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
    schema: blogSchema,
});

const seriesMain = blogSchema.extend({
    main: z.literal(true).default(true),
    groups: z
        .record(
            z.string().refine((group) => {
                const parts = group.split("-");

                if (parts.length > 2) return false;

                for (const part of parts) {
                    if (isNaN(parseInt(part))) return false;
                }
                return true;
            }),
            z.string()
        )
        .transform((value) => {
            const groups: Array<{ start: number; end: number; name: string }> = [];
            for (const key in value) {
                const parts = key.split("-");
                if (parts.length === 1) {
                    groups.push({
                        start: parseInt(parts[0]),
                        end: parseInt(parts[0]),
                        name: value[key],
                    });
                } else {
                    groups.push({
                        start: parseInt(parts[0]),
                        end: parseInt(parts[1]),
                        name: value[key],
                    });
                }
            }
            return groups;
        }),
    series: z.literal(true).default(true),
});
const seriesEntry = blogSchema.extend({
    main: z.literal(false).default(false),
    index: z.number().int(),
    series: z.literal(true).default(true),
});
export type SeriesMain = z.infer<typeof seriesMain>;

const series = defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/series" }),
    schema: z.union([seriesEntry, seriesMain]),
});

const projects = defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
    schema: ({ image }) => z.object({
        title: z.string(),
        description: z.string(),
        featured: z.boolean().default(false),
        timelineSummary: z.string().trim().min(1).optional(),
        thumbnail: image().optional(),
        year: z.number().int(),
        endYear: z.number().int().optional(),
        category: z.string().trim().min(1),
        technologies: z.array(z.string()).min(1),
        demo: z.url({ protocol: /^https$/ }).optional(),
        repository: z.url({ protocol: /^https$/ }).optional(),
    }),
});

export const collections = { blog, series, projects };
