/** Ctrl+K 搜索面板的数据：页面、论文、博客、相册及动态。首次打开面板时才请求。 */
import { galleryConfig } from '../data/gallery';
import { newsItems } from '../data/homepage';
import type { APIRoute } from 'astro';
import { getAllPapersSorted } from '../data/papers';
import { siteVisibility } from '../data/siteVisibility';
import { getListedPosts } from '../utils/posts';

export type SearchItem = {
	type: 'Page' | 'Paper' | 'Post' | 'Album' | 'News';
	title: string;
	/** 副标题：会议、日期等 */
	meta?: string;
	/** 只参与匹配、不显示的文字 */
	keywords?: string;
	href: string;
};

export const GET: APIRoute = async () => {
	const items: SearchItem[] = [
		{ type: 'Page', title: 'Home', keywords:'首页 主页 Junyao Hu', href: '/' },
		{ type: 'Page', title: 'News', keywords:'动态 新闻', href: '/news' },
		{ type: 'Page', title: 'Publications', keywords:'论文 研究 papers', href: '/publication' },
	];
	if (siteVisibility.blog) items.push({ type: 'Page', title: 'Blog', keywords:'博客 文章', href: '/blog' });
	if (siteVisibility.gallery) items.push({ type: 'Page', title: 'Gallery', keywords:'照片 相册 photos', href: '/gallery' });
	if (siteVisibility.friends) items.push({ type: 'Page', title: 'Friends', keywords:'朋友 友链', href: '/friends' });
	items.push({ type: 'Page', title: 'Catnap', meta: 'a tiny game', keywords: 'play game cat', href: '/catnap' });

	for (const p of getAllPapersSorted()) {
		items.push({
			type: 'Paper',
			title: p.title,
			meta: p.venue,
			keywords: [p.year, '论文', p.tldr, ...p.authors.map((a) => a.name)].filter(Boolean).join(' '),
			href: p.links[0]?.href ?? '/publication',
		});
	}

	if (siteVisibility.blog) {
		const posts = await getListedPosts();
		for (const post of posts) {
			items.push({
				type: 'Post',
				title: post.data.title,
				meta: [post.data.category, post.data.publishedDate.toLocaleDateString('en-US',{month:'short',day:'2-digit',year:'numeric'})].filter(Boolean).join(' · '),
				keywords: ['博客 文章', post.data.description, post.data.category, post.data.tags.includes('Annual Review') ? '年度总结 年终总结 年度回顾' : '', ...post.data.tags].filter(Boolean).join(' '),
				href: `/blog/${post.id}/`,
			});
		}
	}

	if (siteVisibility.gallery) {
		for (const album of galleryConfig.albums) {
			items.push({ type: 'Album', title: album.name, href: '/gallery/' + album.id + '/',
				meta: 'Gallery', keywords: ['相册', album.description, album.location, ...(album.tags ?? [])].join(' ') });
		}
	}
	newsItems.forEach((item, i) => {
		items.push({ type: 'News', title: item.text || (item.html || '').replace(/<[^>]*>/g, ''),
			meta: new Date(item.date + 'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'2-digit',year:'numeric'}),
			keywords: ['动态 新闻', item.category, ...(item.papers ?? []).map(p => p.title)].join(' '), href:'/news/#update-' + i });
	});

	return new Response(JSON.stringify(items), {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
};
