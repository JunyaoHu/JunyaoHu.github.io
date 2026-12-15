/** Ctrl+K 搜索面板的数据：页面、论文、博客文章。首次打开面板时才请求。 */
import type { APIRoute } from 'astro';
import { getAllPapersSorted } from '../data/papers';
import { siteVisibility } from '../data/siteVisibility';
import { getListedPosts } from '../utils/posts';

export type SearchItem = {
	type: 'Page' | 'Paper' | 'Post';
	title: string;
	/** 副标题：会议、日期等 */
	meta?: string;
	/** 只参与匹配、不显示的文字 */
	keywords?: string;
	href: string;
};

export const GET: APIRoute = async () => {
	const items: SearchItem[] = [
		{ type: 'Page', title: 'Home', href: '/' },
		{ type: 'Page', title: 'News', href: '/news' },
		{ type: 'Page', title: 'Publications', href: '/publication' },
	];
	if (siteVisibility.blog) items.push({ type: 'Page', title: 'Blog', href: '/blog' });
	if (siteVisibility.gallery) items.push({ type: 'Page', title: 'Gallery', href: '/gallery' });
	if (siteVisibility.friends) items.push({ type: 'Page', title: 'Friends', href: '/friends' });
	items.push({ type: 'Page', title: 'Catnap', meta: 'a tiny game', keywords: 'play game cat', href: '/catnap' });

	for (const p of getAllPapersSorted()) {
		items.push({
			type: 'Paper',
			title: p.title,
			meta: p.venue,
			keywords: [p.tldr, ...p.authors.map((a) => a.name)].filter(Boolean).join(' '),
			href: p.links[0]?.href ?? '/publication',
		});
	}

	if (siteVisibility.blog) {
		const posts = await getListedPosts();
		for (const post of posts) {
			items.push({
				type: 'Post',
				title: post.data.title,
				meta: post.data.publishedDate.toISOString().slice(0, 10),
				keywords: [post.data.description, post.data.category, ...post.data.tags].filter(Boolean).join(' '),
				href: `/blog/${post.id}/`,
			});
		}
	}

	return new Response(JSON.stringify(items), {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
};
