/**
 * 全部论文数据：在首页展示 `featured: true` 的条目；/publication/ 展示本数组排序后的全部。
 * `sortOrder` 越大越靠前；未设时用 `year`。
 *
 * 站内 PDF / 演示图等请放在 `public/paper/...`，链接写以 `/` 开头的路径（勿用 `@assets/`，
 * 该别名只对 `import` 生效，写在 href/src 字符串里浏览器无法解析）。
 *
 * 无演示图：省略 `demo` 字段，或不要写空字符串（`src` 为空则视为无 demo）。
 */

export type PaperAuthor = {
	name: string;
	url?: string;
	equalContrib?: boolean;
	corresponding?: boolean;
};

export type PaperLink = {
	label: string;
	href: string;
	icon?: string;
};

export type Paper = {
	venue?: string;
	bibtex?: { key: string; pages?: string; authors?: string } & (
		| { booktitle: string }
		| { journal: string; doi: string }
	);
	title: string;
	authors: PaperAuthor[];
	tldr?: string;
	links: PaperLink[];
	demo?: { src: string; alt: string };
	featured: boolean;
	year?: number;
	sortOrder?: number;
};

/** 与论文作者列表中的本人姓名一致，用于筛选一作 / 其他 */
export const SELF_AUTHOR_NAME = 'Junyao Hu';

export type PaperAuthorFilterRole = 'first' | 'co-first' | 'other';

function isSelfAuthor(name: string) {
	return name.trim() === SELF_AUTHOR_NAME;
}

function getSelfAuthorIndex(paper: Paper) {
	return paper.authors.findIndex((a) => isSelfAuthor(a.name));
}

/** 本人为单独一作（作者列表首位，且非共同一作） */
export function isSelfFirstAuthorPaper(paper: Paper): boolean {
	return getPaperAuthorFilterRole(paper) === 'first';
}

/** 本人为共同一作（#，且与其他 # 作者同属前列） */
export function isSelfCoFirstAuthorPaper(paper: Paper): boolean {
	return getPaperAuthorFilterRole(paper) === 'co-first';
}

export function getPaperAuthorFilterRole(paper: Paper): PaperAuthorFilterRole {
	const { authors } = paper;
	const selfIdx = getSelfAuthorIndex(paper);
	if (selfIdx === -1) return 'other';

	const self = authors[selfIdx];
	const hasOtherEqualContrib = authors.some((a, i) => i !== selfIdx && a.equalContrib);
	const inLeadingGroup =
		selfIdx === 0 ||
		(Boolean(self.equalContrib) && authors.slice(0, selfIdx).every((a) => a.equalContrib));

	if (self.equalContrib && hasOtherEqualContrib && inLeadingGroup) {
		return 'co-first';
	}
	if (selfIdx === 0) {
		return 'first';
	}
	return 'other';
}

function comparePapers(a: Paper, b: Paper) {
	const y = (b.year ?? 0) - (a.year ?? 0);
	if (y !== 0) return y;
	return (b.sortOrder ?? 0) - (a.sortOrder ?? 0);
}

export const papers: Paper[] = [
	{
		venue: 'CVPR26W CVEU',
		bibtex: { key: 'jia2026dramtransfer', booktitle: 'CVPR Workshop on AI for Creative Visual Content Generation, Editing and Understanding (CVEU)' },
		title:
			'DRA-MTransfer: Physically Realistic Video Motion Transfer with Dual-Grained Re-Adaptation',
		featured: false,
		year: 2026,
		sortOrder: 10,
		authors: [
			{ name: "Guoli Jia", url: "https://scholar.google.cz/citations?&user=A6V0JDAAAAAJ"},
			{ name: "Zhiyuan Ma", url: "https://ponymzy.github.io/"},
			{ name: "Junyao Hu"},
			{ name: "Xinwei Long", url: "https://scholar.google.com/citations?&user=gSA_egQAAAAJ"},
			{ name: "Kai Tian"},
			{ name: "Kaikai Zhao", url: "https://scholar.google.com/citations?user=hDGrCp8AAAAJ"},
			{ name: "Zhaoxiang Liu", url: "https://scholar.google.com/citations?user=L4OXOs0AAAAJ"},
			{ name: "Kai Wang", url: "https://scholar.google.com/citations?user=CFUQLCAAAAAJ"},
			{ name: "Shiguo Lian", url: "https://www.researchgate.net/profile/Shiguo-Lian"},
			{ name: "Bowen Zhou", url: "https://scholar.google.com/citations?user=h3Nsz6YAAAAJ", corresponding: true },
		],
		tldr:
			'DRA-MTransfer leverages dual-grained re-adaptation to unlock motion priors in video diffusion models, enhancing physical realism in motion transfer while maintaining fidelity and coherence.',
		links: [
			{ label: 'Paper', href: '/paper/cvpr26w-dra-mtransfer/paper.pdf', icon: '📃' },
		],
		demo: { src: '/paper/cvpr26w-dra-mtransfer/show.jpg', alt: 'DRA-MTransfer demo' },
	},
	{
		venue: 'CVPR26',
		bibtex: { key: 'hu2026garments2look', booktitle: 'Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)' },
		title:
			'Garments2Look: A Multi-Reference Dataset for High-Fidelity Outfit-Level Virtual Try-On with Clothing and Accessories',
		featured: true,
		year: 2026,
		sortOrder: 10,
		authors: [
			{ name: 'Junyao Hu'},
			{ name: 'Zhongwei Cheng', url: 'https://scholar.google.com/citations?user=ayN-dVwAAAAJ' },
			{ name: 'Waikeung Wong', url: 'https://ieeexplore.ieee.org/author/37404835200' },
			{
				name: 'Xingxing Zou',
				url: 'https://scholar.google.com/citations?user=UhnQA3UAAAAJ',
				corresponding: true,
			},
		],
		tldr:
			'Garments2Look, the first outfit-level VTON dataset with 80K pairs, 40 categories, rich annotations, tests SOTA models and reveals their limitations in layering/styling.',
		links: [
			{
				label: 'Official',
				href: 'https://openaccess.thecvf.com/content/CVPR2026/html/Hu_Garments2Look_A_Multi-Reference_Dataset_for_High-Fidelity_Outfit-Level_Virtual_Try-On_with_CVPR_2026_paper.html',
				icon: '🔗',
			},
			{ label: 'Paper', href: 'https://arxiv.org/abs/2603.14153', icon: '📃' },
			{ label: '中译版', href: '/paper/cvpr26-garments2look/chinese.pdf', icon: '📃' },
			{ label: 'Poster', href: 'https://cvpr.thecvf.com/media/PosterPDFs/CVPR%202026/37269.png', icon: '📊' },
			{ label: 'Code', href: 'https://github.com/ArtmeScienceLab/Garments2Look', icon: '📦' },
			{ label: 'Dataset', href: 'https://huggingface.co/datasets/ArtmeScienceLab/Garments2Look', icon: '🗂️' },
			{ label: 'Model', href: 'https://huggingface.co/ArtmeScienceLab/Garments2Look-LoRA', icon: '🤗' },
			{ label: 'Project', href: 'https://artmesciencelab.github.io/Garments2Look/', icon: '⚒️' },
		],
		demo: { src: '/paper/cvpr26-garments2look/show.gif', alt: 'Garments2Look demo' },
	},
	{
		venue: 'TAFFC26',
		bibtex: { key: 'jia2026emotiondirector', journal: 'IEEE Transactions on Affective Computing', doi: '10.1109/TAFFC.2026.3734474' },
		title: 'Emotion-Director: From Emotion-Aware Image Generation to Art Design',
		featured: false,
		year: 2026,
		sortOrder: 10,
		authors: [
			{ name: 'Guoli Jia', url: 'https://scholar.google.cz/citations?&user=A6V0JDAAAAAJ', equalContrib: true },
			{ name: 'Junyao Hu', equalContrib: true },
			{ name: 'Xinwei Long', url: 'https://scholar.google.com/citations?&user=gSA_egQAAAAJ'},
			{ name: 'Kai Tian'},
			{ name: 'Kaikai Zhao', url: 'https://scholar.google.com/citations?user=hDGrCp8AAAAJ'},
			{ name: 'Zhaoxiang Liu' },
			{ name: 'Kai Wang' },
			{ name: 'Shiguo Lian' },
			{ name: 'Kaiyan Zhang', url: 'https://iseesaw.github.io/'},
			{ name: 'Ning Ding', url: 'https://www.stingning.cn/'},
			{ name: 'Bowen Zhou', url: 'https://scholar.google.com/citations?user=h3Nsz6YAAAAJ', corresponding: true },
		],
		tldr:
			'Emotion-Director combines multimodal diffusion, negative-emotion preference optimization, and collaborative prompt rewriting for emotion-aware image generation and art design.',
		links: [
			{ label: 'Official', href: 'https://doi.org/10.1109/TAFFC.2026.3734474', icon: '🔗' },
			{ label: 'Paper', href: 'https://arxiv.org/abs/2512.19479', icon: '📃' },
		],
		demo: { src: '/paper/arxiv25-emotion-director/show.jpg', alt: 'Emotion-Director demo' },
	},
	{
		venue: 'CVPR24',
		bibtex: {
			key: 'zhang2024extdm',
			booktitle: 'Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)',
			pages: '19310--19320',
			authors: 'Zhicheng Zhang and Junyao Hu and Wentao Cheng and Danda Pani Paudel and Jufeng Yang',
		},
		title: 'ExtDM: Distribution Extrapolation Diffusion Model for Video Prediction',
		featured: false,
		year: 2024,
		sortOrder: 10,
		authors: [
			{ name: 'Zhicheng Zhang', url: 'https://zzcheng.top/', equalContrib: true },
			{ name: 'Junyao Hu', equalContrib: true },
			{ name: 'Wentao Cheng', url: 'https://wtchengcv.github.io/', corresponding: true },
			{ name: 'Danda Paudel', url: 'https://insait.ai/dr-danda-paudel/' },
			{ name: 'Jufeng Yang', url: 'https://cv.nankai.edu.cn/' },
		],
		tldr:
			'We present ExtDM, a new diffusion model that extrapolates video content from current frames by accurately modeling distribution shifts towards future frames.',
		links: [
			{ label: 'Paper', href: '/paper/cvpr24-extdm/paper.pdf', icon: '📃' },
			{ label: '中译版', href: '/paper/cvpr24-extdm/chinese.pdf', icon: '📃' },
			{ label: 'Code', href: 'https://github.com/nku-zhichengzhang/ExtDM', icon: '📦' },
			{ label: 'Project', href: 'https://zzcheng.top/ExtDM', icon: '⚒️' },
			{ label: 'Poster', href: '/paper/cvpr24-extdm/poster.pdf', icon: '📊' },
			{ label: 'Slide', href: '/paper/cvpr24-extdm/slide.pdf', icon: '📅' },
			{ label: 'Video (Bilibili)', href: 'https://www.bilibili.com/video/BV1dC411E72q', icon: '🎞️' },
		],
		demo: { src: '/paper/cvpr24-extdm/show.gif', alt: 'ExtDM demo' },
	},
];

export function getFeaturedPapers(): Paper[] {
	return papers.filter((p) => p.featured).sort(comparePapers);
}

export function getAllPapersSorted(): Paper[] {
	return [...papers].sort(comparePapers);
}

/** 有有效演示图 URL 时才为 true（可省略 `demo` 或留空 `src` 表示无图） */
export function paperHasDemoMedia(paper: Paper): boolean {
	const src = paper.demo?.src;
	return typeof src === 'string' && src.trim().length > 0;
}
