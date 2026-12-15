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
