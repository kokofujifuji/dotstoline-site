import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 日記1日分。ファイル名は day-000.md のように Day の番号で付ける。
const posts = defineCollection({
	loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
	schema: z.object({
		day: z.number().int().min(0),
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		// 日記の中の出来事が起きた日（例：2026年12月18日〜20日）。省略すると公開日を出す。
		period: z.string().optional(),
		// その日の収支（円）。売上・経費とも、税金や手数料を引く前の金額ではなく実際に動いたお金。
		sales: z.number().default(0),
		expenses: z.number().default(0),
		// 「今日のまとめ」に出す3行
		summary: z.array(z.string()).max(4).optional(),
		image: z
			.object({
				src: z.string(),
				alt: z.string(),
			})
			.optional(),
	}),
});

export const collections = { posts };
