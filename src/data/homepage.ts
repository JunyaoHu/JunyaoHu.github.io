/** 主页文案与列表数据，按需修改 */

import avatarImage from '@assets/avatar.jpg';
import wechatQr from '@assets/wechat.png';

export const homeHero = {
	name: 'Junyao Hu',
	nameZh: '胡钧耀',
	/** 名字上方的一行小字 */
	eyebrow: 'Ph.D. Student · PolyU Fashion & Textiles · Hong Kong',
	tagline: 'I have a little dream to chase, and I have a long way to go.',
	updated: 'Last updated: Jul 12, 2026',
	/** 头像：换图时改 import 路径或文件名 */
	avatar: avatarImage,
};

/** 首屏下方滚动条里的研究关键词 */
export const focusKeywords = ['Art', 'Film', 'Video', 'Design', 'Fashion', 'Emotion', 'Virtual Try-On'];

export type SocialLink = {
	name: string;
	icon: string;
	/** 没有合适图标的平台用文字代替图标（如小红书） */
	label?: string;
	url: string;
	/** 为 true 时在浏览器新标签页打开（如站内资源链接默认不会新开） */
	openInNewTab?: boolean;
};

export const socialLinks: SocialLink[] = [
	{
		name: 'GitHub',
		icon: 'simple-icons:github',
		url: 'https://github.com/JunyaoHu',
	},
	{
		name: 'Google Scholar',
		icon: 'simple-icons:googlescholar',
		url: 'https://scholar.google.com/citations?user=pOgwDdcAAAAJ',
	},
	{
		name: 'Email',
		icon: 'material-symbols:mail',
		url: 'mailto:hujunyao0329@gmail.com',
	},
	{
		name: 'LinkedIn',
		icon: 'simple-icons:linkedin',
		url: 'https://www.linkedin.com/in/junyao-hu/',
	},
	// url 留空的条目不会显示：填上你的主页链接即可出现
	{
		name: 'Xiaohongshu',
		icon: '',
		label: 'RED',
		url: 'https://www.xiaohongshu.com/user/profile/61f7fa88000000001000f9b5',
	},
	{
		name: 'X',
		icon: 'simple-icons:x',
		url: 'https://x.com/junyao_hu',
	},
	{
		name: 'WeChat',
		url: wechatQr.src,
		icon: 'simple-icons:wechat',
		openInNewTab: true,
	},
];

/** 新闻类别：只允许这些 key，emoji 与展示文案由 NEWS_CATEGORY_META 推导 */
export const NEWS_CATEGORY_META = {
	accepted: { emoji: '😋', label: 'Accepted' },
	activity: { emoji: '💼', label: 'Activity' },
	study: { emoji: '✒️', label: 'Study' },
} as const;

export type NewsCategory = keyof typeof NEWS_CATEGORY_META;

export type NewsItem = {
	date: string;
	category: NewsCategory;
	text?: string;
	html?: string;
	/** 可选：这条消息对应的论文。填了之后该条可以点开，展开论文标题和链接 */
	papers?: { title: string; href?: string }[];
};

export const newsItems: NewsItem[] = [
	{
		date: '2026-05-08',
		category: 'activity',
		html: 'I attended <a href="https://valser.org/2026/#/">VALSE 2026</a> (Wuhan, China).',
	},
	{
		date: '2026-03-26',
		category: 'accepted',
		text: 'A paper was accepted to CVPR 2026 Workshop CVEU.',
		papers: [
			{
				title: 'DRA-MTransfer: Physically Realistic Video Motion Transfer with Dual-Grained Re-Adaptation',
				href: '/paper/cvpr26w-dra-mtransfer/paper.pdf',
			},
		],
	},
	{
		date: '2026-02-23',
		category: 'accepted',
		text: 'A paper was accepted to CVPR 2026.',
		papers: [
			{
				title: 'Garments2Look: A Multi-Reference Dataset for High-Fidelity Outfit-Level Virtual Try-On with Clothing and Accessories',
				href: 'https://arxiv.org/abs/2603.14153',
			},
		],
	},
	{
		date: '2025-06-06',
		category: 'activity',
		html: 'I attended <a href="http://valser.org/2025">VALSE 2025</a> (Zhuhai, China).',
	},
	{
		date: '2025-04-19',
		category: 'activity',
		html: 'I attended <a href="https://amc.hkust.edu.hk/events/1st-hkust-ai-film-festival">First AMC AI Film Festival</a> (Hongkong, China).',
	},
	{
		date: '2025-03-08',
		category: 'accepted',
		html: 'A film was selected as Finalist at <a href="https://amc.hkust.edu.hk/events/1st-hkust-ai-film-festival">First AMC AI Film Festival</a>.',
	},
	{
		date: '2024-05-05',
		category: 'activity',
		html: 'I attended <a href="http://valser.org/2024">VALSE 2024</a> (Chongqing, China).',
	},
	{
		date: '2024-02-27',
		category: 'accepted',
		html: 'A paper was accepted to CVPR 2024, and I was honored as one of <a href="https://x.com/CVPR/status/1793616950314369239">Outstanding Reviewers</a> (top 2%).',
		papers: [
			{
				title: 'ExtDM: Distribution Extrapolation Diffusion Model for Video Prediction',
				href: 'https://zzcheng.top/ExtDM',
			},
		],
	},
	{
		date: '2023-07-15',
		category: 'study',
		html: 'I ended my undergraduate life at <a href="https://www.cumt.edu.cn/">China University of Mining and Technology (CUMT)</a>, thanks to all teachers and friends around me, especially my parents.',
	},
	{
		date: '2023-06-10',
		category: 'activity',
		html: 'I attended <a href="http://valser.org/2023">VALSE 2023</a> (Wuxi, China).',
	},
];

/** 显示在论文列表上方的说明（如 # / * 含义）；论文条目在 `src/data/papers.ts` */
export const publicationsGlobalNote =
	'Note: # = Equal Contribution, * = Corresponding Author.';

/** 完整论文列表页 */
export const publicationsMoreHref = '/publication';

export const commentsPlaceholder =
	'评论未启用。';
