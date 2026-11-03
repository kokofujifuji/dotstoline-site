import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
	loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		category: z.string(),
		promotion: z.boolean().optional(),
		affiliate: z
			.object({
				href: z.string(),
				label: z.string(),
				microcopy: z.string(),
				variant: z.enum(['orange', 'green']).optional(),
			})
			.optional(),
		affiliates: z
			.array(
				z.object({
					href: z.string(),
					label: z.string(),
					microcopy: z.string(),
					variant: z.enum(['orange', 'green']).optional(),
				}),
			)
			.optional(),
	}),
});

export const collections = { posts };
