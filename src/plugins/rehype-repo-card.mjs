import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { h, s } from 'hastscript';
import { visit } from 'unist-util-visit';

/**
 * GitHub 仓库卡片：`::github{repo="owner/name"}`
 *
 * 卡片在「构建时」生成为纯静态 HTML，页面上不带任何脚本，也不向第三方发请求。
 * 仓库信息（简介、语言、star、fork、协议）在构建时从 GitHub API 取一次并缓存；
 * 取不到（断网、限流、仓库不存在）时退化成只有仓库名的简洁卡片，不会出现一直转圈的骨架屏。
 *
 * 可选属性：
 *   description="..."  自己写简介，优先于 GitHub 上的简介
 *
 * 构建环境里若有 GITHUB_TOKEN，会带上它以提高 API 限额（可选）。
 */

const CACHE_FILE = resolve('node_modules/.cache/repo-card.json');
const CACHE_TTL = 24 * 60 * 60 * 1000; // 一天内不重复请求
// 构建 / 启动时主线程很忙，计时器容易被拖过头，所以超时给得宽一些，失败再试一次
const FETCH_TIMEOUT = 20000;
const FETCH_ATTEMPTS = 2;
const REPO_PATTERN = /^[\w.-]+\/[\w.-]+$/;

/** 常见语言的标识色，没列出的用中性灰 */
const LANGUAGE_COLORS = {
	Python: '#3572A5',
	JavaScript: '#f1e05a',
	TypeScript: '#3178c6',
	Vue: '#41b883',
	Astro: '#ff5a03',
	HTML: '#e34c26',
	CSS: '#663399',
	'C++': '#f34b7d',
	C: '#555555',
	Java: '#b07219',
	Go: '#00ADD8',
	Rust: '#dea584',
	Shell: '#89e051',
	'Jupyter Notebook': '#DA5B0B',
	TeX: '#3D6117',
	MATLAB: '#e16737',
	Swift: '#F05138',
	Kotlin: '#A97BFF',
};

// 图标路径来自 GitHub Octicons（MIT 协议），内联进 HTML，不依赖外部资源
const ICONS = {
	repo: 'M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z',
	star: 'M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z',
	fork: 'M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z',
	law: 'M8.75.75V2h.985c.304 0 .603.08.867.231l1.29.736c.038.022.08.033.124.033h2.234a.75.75 0 0 1 0 1.5h-.427l2.111 4.692a.75.75 0 0 1-.154.838l-.53-.53.529.531-.001.002-.002.002-.006.006-.006.005-.01.01-.045.04c-.21.176-.441.327-.686.45C14.556 10.78 13.88 11 13 11a4.498 4.498 0 0 1-2.023-.454 3.544 3.544 0 0 1-.686-.45l-.045-.04-.016-.015-.006-.006-.004-.004v-.001a.75.75 0 0 1-.154-.838L12.178 4.5h-.162c-.305 0-.604-.079-.868-.231l-1.29-.736a.245.245 0 0 0-.124-.033H8.75V13h2.5a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5h2.5V3.5h-.984a.245.245 0 0 0-.124.033l-1.289.737c-.265.15-.564.23-.869.23h-.162l2.112 4.692a.75.75 0 0 1-.154.838l-.53-.53.529.531-.001.002-.002.002-.006.006-.016.015-.045.04c-.21.176-.441.327-.686.45C4.556 10.78 3.88 11 3 11a4.498 4.498 0 0 1-2.023-.454 3.544 3.544 0 0 1-.686-.45l-.045-.04-.016-.015-.006-.006-.004-.004v-.001a.75.75 0 0 1-.154-.838L2.178 4.5H1.75a.75.75 0 0 1 0-1.5h2.234a.249.249 0 0 0 .125-.033l1.288-.737c.265-.15.564-.23.869-.23h.984V.75a.75.75 0 0 1 1.5 0Zm2.945 8.477c.285.135.718.273 1.305.273s1.02-.138 1.305-.273L13 6.327Zm-10 0c.285.135.718.273 1.305.273s1.02-.138 1.305-.273L3 6.327Z',
	arrow: 'M4.22 11.78a.75.75 0 0 1 0-1.06L9.44 5.5H5.75a.75.75 0 0 1 0-1.5h5.5a.75.75 0 0 1 .75.75v5.5a.75.75 0 0 1-1.5 0V6.56l-5.22 5.22a.75.75 0 0 1-1.06 0Z',
};

const icon = (name, className) =>
	s('svg', { class: className, viewBox: '0 0 16 16', width: 16, height: 16, fill: 'currentColor', 'aria-hidden': 'true' }, [
		s('path', { d: ICONS[name] }),
	]);

const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });

// ---- 构建时取数据（内存 + 磁盘两级缓存） ----

/** @type {Record<string, { at: number, data: object | null }> | null} */
let diskCache = null;
/** @type {Map<string, Promise<object | null>>} */
const pending = new Map();

async function loadDiskCache() {
	if (diskCache) return diskCache;
	try {
		diskCache = JSON.parse(await readFile(CACHE_FILE, 'utf8'));
	} catch {
		diskCache = {};
	}
	return diskCache;
}

/** 写盘排队执行，避免多个仓库同时取完时互相覆盖 */
let saving = Promise.resolve();
function saveDiskCache() {
	saving = saving.then(async () => {
		try {
			// 先并入磁盘上已有的记录（可能是另一个进程刚写的），每个仓库保留较新的那条
			try {
				const onDisk = JSON.parse(await readFile(CACHE_FILE, 'utf8'));
				for (const [repo, entry] of Object.entries(onDisk)) {
					if (!diskCache[repo] || diskCache[repo].at < entry.at) diskCache[repo] = entry;
				}
			} catch {
				// 还没有缓存文件
			}
			await mkdir(dirname(CACHE_FILE), { recursive: true });
			await writeFile(CACHE_FILE, JSON.stringify(diskCache, null, '\t'));
		} catch {
			// 缓存写不进去不影响构建
		}
	});
	return saving;
}

async function fetchRepo(repo) {
	const cache = await loadDiskCache();
	const hit = cache[repo];
	if (hit && Date.now() - hit.at < CACHE_TTL) return hit.data;

	try {
		const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'astro-repo-card' };
		if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
		let res;
		for (let attempt = 1; ; attempt++) {
			try {
				res = await fetch(`https://api.github.com/repos/${repo}`, {
					headers,
					signal: AbortSignal.timeout(FETCH_TIMEOUT),
				});
				break;
			} catch (err) {
				if (attempt >= FETCH_ATTEMPTS) throw err;
			}
		}
		if (res.status === 404) {
			cache[repo] = { at: Date.now(), data: null };
		} else if (res.ok) {
			const d = await res.json();
			cache[repo] = {
				at: Date.now(),
				data: {
					description: d.description ?? '',
					language: d.language ?? '',
					stars: d.stargazers_count ?? 0,
					forks: d.forks_count ?? 0,
					license: d.license?.spdx_id && d.license.spdx_id !== 'NOASSERTION' ? d.license.spdx_id : '',
					archived: Boolean(d.archived),
				},
			};
		} else {
			throw new Error(`HTTP ${res.status}`);
		}
		await saveDiskCache();
		return cache[repo].data;
	} catch (err) {
		console.warn(`[repo-card] 取不到 ${repo} 的信息（${err.message}），${hit ? '沿用旧缓存' : '显示简洁卡片'}`);
		// 请求失败：有旧数据就继续用旧的
		return hit ? hit.data : null;
	}
}

function getRepo(repo) {
	if (!pending.has(repo)) pending.set(repo, fetchRepo(repo));
	return pending.get(repo);
}

// ---- 生成卡片 ----

function buildCard(repo, info, attrs) {
	const [owner, name] = repo.split('/');
	const description = (attrs.description || info?.description || '').replace(/:[a-z0-9_+-]+:/gi, '').trim();

	const meta = [];
	if (info?.language) {
		meta.push(
			h('span', { class: 'repo-card__meta-item' }, [
				h('span', {
					class: 'repo-card__lang-dot',
					style: `background:${LANGUAGE_COLORS[info.language] ?? '#8b949e'}`,
				}),
				info.language,
			]),
		);
	}
	if (info) {
		meta.push(
			h('span', { class: 'repo-card__meta-item', title: `${info.stars} stars` }, [icon('star'), compact.format(info.stars)]),
			h('span', { class: 'repo-card__meta-item', title: `${info.forks} forks` }, [icon('fork'), compact.format(info.forks)]),
		);
		if (info.license) meta.push(h('span', { class: 'repo-card__meta-item' }, [icon('law'), info.license]));
		if (info.archived) meta.push(h('span', { class: 'repo-card__badge' }, 'Archived'));
	}

	return h(
		'a',
		{
			class: 'repo-card',
			href: `https://github.com/${repo}`,
			target: '_blank',
			rel: 'noopener noreferrer',
			'aria-label': `GitHub: ${repo}`,
		},
		[
			h('span', { class: 'repo-card__head' }, [
				icon('repo', 'repo-card__icon'),
				h('span', { class: 'repo-card__name' }, [
					h('span', { class: 'repo-card__owner' }, owner),
					h('span', { class: 'repo-card__slash' }, '/'),
					h('span', { class: 'repo-card__repo' }, name),
				]),
				icon('arrow', 'repo-card__arrow'),
			]),
			description && h('span', { class: 'repo-card__desc' }, description),
			meta.length > 0 && h('span', { class: 'repo-card__meta' }, meta),
		].filter(Boolean),
	);
}

export default function rehypeRepoCard() {
	return async (tree) => {
		const targets = [];
		visit(tree, 'element', (node, index, parent) => {
			if (node.tagName === 'github' && parent && typeof index === 'number') {
				targets.push({ node, index, parent });
			}
		});

		await Promise.all(
			targets.map(async ({ node, index, parent }) => {
				const attrs = node.properties ?? {};
				const repo = String(attrs.repo ?? '').trim();
				if (!REPO_PATTERN.test(repo)) {
					parent.children[index] = h('p', { class: 'repo-card-error' }, `::github 的 repo 应写成 "owner/name"，现在是 "${repo}"`);
					return;
				}
				parent.children[index] = buildCard(repo, await getRepo(repo), attrs);
			}),
		);
	};
}
