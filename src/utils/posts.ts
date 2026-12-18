import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogEntry = CollectionEntry<'blog'>;

/**
 * 列表、RSS、搜索等处用的文章：按发布日期倒序，并排除「译文」条目。
 * 译文（frontmatter 里写了 `translationOf`）不单独成页，而是和原文显示在同一页、用 EN / 中文 切换。
 */
export async function getListedPosts(): Promise<BlogEntry[]> {
	return (await getCollection('blog'))
		.filter((p) => !p.data.translationOf)
		.sort((a, b) => b.data.publishedDate.valueOf() - a.data.publishedDate.valueOf());
}

/** 找出某篇文章的译文（没有则为 undefined） */
export async function getTranslationOf(id: string): Promise<BlogEntry | undefined> {
	return (await getCollection('blog')).find((p) => p.data.translationOf === id);
}

export const picks = [
  ['2025-review', '远近之间', '2025 年度总结，回看 AI 时代的生活与工作。'],
  ['advice-for-freshman-2022', '端正奋斗心态，追寻自身热爱', '写给大学新生的朋辈指导讲座文字稿。'],
];
