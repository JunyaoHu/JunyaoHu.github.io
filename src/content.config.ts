import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string().optional().default(''),
			// Transform string to Date object
			publishedDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			/** 分类，统一用英文（如 Self-Study、Course Notes、Projects），这样中英文页面都能用 */
			category: z.string().optional().default(''),
			/** 标签，统一用英文，无需写 # */
			tags: z.array(z.string()).optional().default([]),
			/** 为 false 时不显示该文评论区 */
			comment: z.boolean().optional().default(true),
			/** 正文语言，只在做中英双语时需要写：'zh' 或 'en' */
			lang: z.enum(['zh', 'en']).optional(),
			/**
			 * 写在「译文」文件里：填原文的 id（即原文文件名去掉扩展名）。
			 * 译文不会出现在列表里，而是和原文显示在同一页，由 EN / 中文 按钮切换。
			 */
			translationOf: z.string().optional(),
			/** 为 true 时出现在主页的 Selected Posts 里 */
			featured: z.boolean().optional(),
			/** 文末「在别处讨论」的链接，如小红书、X 上对应的帖子 */
			discussion: z
				.array(z.object({ label: z.string(), url: z.string().url() }))
				.optional()
				.default([]),
		}),
});

export const collections = { blog };
