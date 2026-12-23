// 友链配置

/** 本站信息（友链互换页左侧展示） */
export type FriendsSiteInfo = {
	name: string;
	desc: string;
	url: string;
	avatar: string;
	email: string;
};

export const friendsSiteInfo: FriendsSiteInfo = {
	name: 'Junyao Hu',
	desc: '胡钧耀',
	url: 'https://junyaohu.github.io/',
	avatar:
		'https://junyaohu.github.io/images/friends/junyao-hu.jpg',
	email: 'hujunyao0329@gmail.com',
};

/** 可复制的友链字段（左侧列表） */
export const friendsSiteCopyFields: {
	labelZh: string;
	labelEn: string;
	getValue: (s: FriendsSiteInfo) => string;
}[] = [
	{ labelZh: '站点名称', labelEn: 'Site name', getValue: (s) => s.name },
	{ labelZh: '站点描述', labelEn: 'Site description', getValue: (s) => s.desc },
	{ labelZh: '站点链接', labelEn: 'Site URL', getValue: (s) => s.url },
	{ labelZh: '头像链接', labelEn: 'Avatar URL', getValue: (s) => s.avatar },
];

export type FriendsExchangeNote = {
	titleZh: string;
	titleEn: string;
	contentZh: string;
	contentEn: string;
};

export const friendsExchangeNotes: FriendsExchangeNote[] = [
	{
		titleZh: '互换原则',
		titleEn: 'Reciprocity',
		contentZh: '请先将本站添加到您的友链页面，确认后会添加您的友链',
		contentEn: 'Please add this site to your links page first; we will add yours after verification.',
	},
	{
		titleZh: '链接维护',
		titleEn: 'Link maintenance',
		contentZh: '友链网站长期无法访问或内容违规，将会被移除',
		contentEn: 'Links may be removed if the site is unreachable for a long time or violates guidelines.',
	},
	{
		titleZh: '内容要求',
		titleEn: 'Content',
		contentZh: '内容积极向上，不含有任何含色情/反动/暴力等违法违规内容',
		contentEn: 'Positive content only; no illegal or harmful material.',
	},
	{
		titleZh: '站点要求',
		titleEn: 'Site requirements',
		contentZh: '支持 HTTPS，以原创内容为主，能够正常访问且有持续更新',
		contentEn: 'HTTPS preferred; original content; stable access and occasional updates.',
	},
];

/** 邮件/留言申请时使用的模板（可复制，中英对照） */
export const friendsApplicationTemplate = `站点名称 / Site name：
站点描述 / Site description：
站点链接 / Site URL：
头像链接 / Avatar URL：`;

export type FriendsApplicationStep = {
	titleZh: string;
	titleEn: string;
	descriptionZh: string;
	descriptionEn: string;
};

export const friendsApplicationSteps: FriendsApplicationStep[] = [
	{
		titleZh: '添加本站友链',
		titleEn: 'Add this site to your links',
		descriptionZh: '请先在您的网站友链页面添加本站信息，可直接复制左侧各字段',
		descriptionEn: 'Add our site info on your links page first; copy the fields from the left panel.',
	},
	{
		titleZh: '评论区留言 / 发送申请邮件',
		titleEn: 'Comment or email your request',
		descriptionZh: '复制并修改下方模板，通过评论区或邮件发送。',
		descriptionEn: 'Copy and edit the template below, then send it via comment or email.',
	},
	{
		titleZh: '等待审核',
		titleEn: 'Wait for review',
		descriptionZh: '确认信息无误后会尽快添加您的友链',
		descriptionEn: 'We will add your link after we verify the details.',
	},
];

/** 申请说明区块 UI 文案 */
export const friendsApplicationUi = {
	sectionAria: 'Friend link application · 友链申请',
	panelTitleZh: '申请友链',
	panelTitleEn: 'Apply for a friend link',
	notesTitleZh: '注意事项',
	notesTitleEn: 'Notes',
	templateLabelZh: '邮件模板',
	templateLabelEn: 'Email template',
	copyEmail: 'Copy email · 复制邮箱',
	copyTemplate: 'Copy template · 复制模板',
} as const;

export type FriendLink = {
	title: string; // 友链标题
	imgurl: string; // 头像图片URL
	desc: string; // 友链描述
	siteurl: string; // 友链地址
	category: string; // 唯一主要专业类别
	weight: number; // 权重，数字越大排序越靠前
	enabled: boolean; // 是否启用
	ourLab?: boolean; // 是否是本实验室成员（Our Lab 筛选用），不写就是 false
};

export type FriendsPageConfig = {
	/** 是否显示互换说明（本站信息、申请步骤、注意事项） */
	showCustomContent?: boolean;
	showComment?: boolean; // 是否显示评论区，默认 true
	randomizeSort?: boolean; // 是否打乱排序，如果为 true，将忽略 weight，随机排序
};

// 友链页面配置
export const friendsPageConfig: FriendsPageConfig = {
	showCustomContent: true,
	showComment: true,
	// 是否开启随机排序配置，如果开启，就会忽略权重，构建时进行一次随机排序
	randomizeSort: true,
};

// 友链配置
export const friendsConfig: FriendLink[] = [
	{
		"title": "ZHU Shumin",
		"imgurl": "https://avatars.githubusercontent.com/u/110874739?v=4",
		"desc": "朱淑敏",
		"ourLab": true,
		"siteurl": "https://github.com/FST-ZHUSHUMIN",
		"weight": 1,
		"enabled": true,
		"category": "AIGC"
	},
	{
		"title": "SHI Wenda",
		"imgurl": "https://wendashi.github.io/images/android-chrome-512x512.png",
		"desc": "石闻达",
		"ourLab": true,
		"siteurl": "https://wendashi.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "AIGC"
	},
	{
		"title": "FENG Yuheng",
		"imgurl": "https://avatars.githubusercontent.com/u/80461352?v=4",
		"desc": "冯煜恒",
		"ourLab": true,
		"siteurl": "https://github.com/Yuheng-Feng",
		"weight": 1,
		"enabled": true,
		"category": "AIGC"
	},
	{
		"title": "NIU Mengyuan",
		"imgurl": "/images/friends/niu-mengyuan.webp",
		"desc": "Agentic 3D",
		"ourLab": true,
		"siteurl": "https://starrynmy.github.io/MY-website/",
		"weight": 1,
		"enabled": true,
		"category": "AIGC"
	},
	{
		"title": "DAI Zichen",
		"imgurl": "https://saintcen.github.io/images/avatar-profile.jpg",
		"desc": "Sa1ntCHEN",
		"siteurl": "https://saintcen.github.io/archives/",
		"weight": 1,
		"enabled": true,
		"category": "AIGC"
	},
	{
		"title": "Matrix",
		"imgurl": "/images/friends/matrix-mingzai.webp",
		"desc": "Embodied AI",
		"siteurl": "https://www.xiaohongshu.com/user/profile/62b9d7e9000000001501fcef",
		"weight": 1,
		"enabled": true,
		"category": "Agents & Embodied AI"
	},
	{
		"title": "ZHU Jiayu",
		"imgurl": "https://sns-avatar-qc.xhscdn.com/avatar/1040g2jo31n1mchsjl86g49k5mcv1o1tiqibusq8",
		"desc": "朱佳瑜",
		"ourLab": true,
		"siteurl": "https://www.xiaohongshu.com/user/profile/59413e1c6a6a6942134307b2",
		"weight": 1,
		"enabled": true,
		"category": "Art, Design & HCI"
	},
	{
		"title": "YE Tian",
		"imgurl": "https://owen718.github.io/profile/portrait_nvidia-shanghai-night.jpg",
		"desc": "叶田",
		"siteurl": "https://owen718.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "Agents & Embodied AI"
	},
	{
		"title": "SHAO Shitong",
		"imgurl": "https://shaoshitong.github.io/assets/img/shitong-shao-profile-800.webp",
		"desc": "邵世通",
		"siteurl": "https://shaoshitong.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "AIGC"
	},
	{
		"title": "ZHANG Zhicheng",
		"imgurl": "https://zzcheng.top/assets/img/profile.png",
		"desc": "张知诚，非常好师兄",
		"siteurl": "https://zzcheng.top",
		"weight": 1,
		"enabled": true,
		"category": "AIGC"
	},
	{
		"title": "LIU Xin",
		"imgurl": "https://xinliu29.github.io/images/xinliu.jpg",
		"desc": "刘鑫",
		"siteurl": "https://xinliu29.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "Visual Perception"
	},
	{
		"title": "ZHOU Shihao",
		"imgurl": "https://joshyzhou.github.io/images/rounded_self_shihaozhou.png",
		"desc": "周世豪",
		"siteurl": "https://joshyzhou.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "Visual Perception"
	},
	{
		"title": "ZHAO Pancheng",
		"imgurl": "https://zhaopancheng.top/images/profile.jpg",
		"desc": "赵攀诚",
		"siteurl": "https://zhaopancheng.top/",
		"weight": 1,
		"enabled": true,
		"category": "Visual Perception"
	},
	{
		"title": "JIA Guoli",
		"imgurl": "https://exped1230.github.io/images/jgl.jpg",
		"desc": "贾国力",
		"siteurl": "https://exped1230.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "AIGC"
	},
	{
		"title": "WEN Changsong",
		"imgurl": "https://downdric.github.io/self-photo.jpg",
		"desc": "文长崧",
		"siteurl": "https://downdric.github.io",
		"weight": 1,
		"enabled": true,
		"category": "Visual Perception"
	},
	{
		"title": "WANG Weicheng",
		"imgurl": "https://avatars.githubusercontent.com/u/81733044?v=4",
		"desc": "汪炜澄",
		"siteurl": "https://wei-cheng777.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "AIGC"
	},
	{
		"title": "QIN Rong",
		"imgurl": "https://qinrong-nku.github.io/qr.jpg",
		"desc": "秦荣",
		"siteurl": "https://qinrong-nku.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "Visual Perception"
	},
	{
		"title": "ZHAO Chenxi",
		"imgurl": "https://avatars.githubusercontent.com/u/126676716?v=4",
		"desc": "赵晨曦",
		"siteurl": "https://github.com/ZhaoChenxi-nku",
		"weight": 1,
		"enabled": true,
		"category": "Visual Perception"
	},
	{
		"title": "QU Lishen",
		"imgurl": "https://qulishen.github.io/images/zipai.jpg",
		"desc": "瞿立燊",
		"siteurl": "https://qulishen.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "Visual Perception"
	},
	{
		"title": "LI Yunheng",
		"imgurl": "https://lyhisme.github.io/images/bio/android-chrome-512x512.png",
		"desc": "李运恒，非常好室友",
		"siteurl": "https://lyhisme.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "Agents & Embodied AI"
	},
	{
		"title": "OU Zeyu",
		"imgurl": "https://theoyu.top/avatar.jpg",
		"desc": "很有思考深度",
		"siteurl": "https://theoyu.top/",
		"weight": 1,
		"enabled": true,
		"category": "Software & Security"
	},
	{
		"title": "LI Chunyang",
		"imgurl": "https://lichunyang.top/images/self.jpg",
		"desc": "秋月学姐~",
		"siteurl": "http://lichunyang.top",
		"weight": 1,
		"enabled": true,
		"category": "Software & Security"
	},
	{
		"title": "Tim",
		"imgurl": "https://www.zair.top/img/logo.png",
		"desc": "20级大数据专业",
		"siteurl": "https://www.zair.top/",
		"weight": 1,
		"enabled": true,
		"category": "Software & Security"
	},
	{
		"title": "LUO Hongkun",
		"imgurl": "https://files.seeusercontent.com/2026/03/28/r7Qr/logo.jpg",
		"desc": "罗宏昆 20级测绘工程专业",
		"siteurl": "https://luohongkun.top/scholar/",
		"weight": 1,
		"enabled": true,
		"category": "Agents & Embodied AI"
	},
	{
		"title": "WU Chenglong",
		"imgurl": "https://github.com/Orangon.png",
		"desc": "武成龙 2019级地理信息科学专业",
		"siteurl": "https://orangon.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "Software & Security"
	},
	{
		"title": "DENG Zhicheng",
		"imgurl": "https://avatars.githubusercontent.com/u/90995599?v=4",
		"desc": "邓智城",
		"siteurl": "https://dddddzc.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "Software & Security"
	},
	{
		"title": "ZHUANG Cailin",
		"imgurl": "https://github.com/journey-zhuang.png",
		"desc": "庄才林",
		"siteurl": "https://journey-zhuang.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "Art, Design & HCI"
	},
	{
		"title": "ZHOU Donghao",
		"imgurl": "https://avatars.githubusercontent.com/u/42346902?v=4",
		"desc": "周冬豪",
		"siteurl": "https://github.com/Correr-Zhou",
		"weight": 1,
		"enabled": true,
		"category": "AIGC"
	},
	{
		"title": "ZHOU Zikai",
		"imgurl": "https://klayand.github.io/images/profile.jpg",
		"desc": "Generative AI",
		"siteurl": "https://klayand.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "AIGC"
	},
	{
		"title": "YANG Xiangpeng",
		"imgurl": "https://xiangpengyang.github.io/images/yxp.jpg",
		"desc": "Video generation",
		"siteurl": "https://xiangpengyang.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "AIGC"
	},
	{
		"title": "XIE Ji",
		"imgurl": "https://horizonwind2004.github.io/assets/images/profile.jpg",
		"desc": "谢集",
		"siteurl": "https://horizonwind2004.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "AIGC"
	},
	{
		"title": "CHEN Sixiang",
		"imgurl": "https://ephemeral182.github.io/csx5.jpg",
		"desc": "陈思翔",
		"siteurl": "https://ephemeral182.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "AIGC"
	},
	{
		"title": "LIN Jingyu",
		"imgurl": "https://jonyond-lin.github.io/images/profile.jpg",
		"desc": "林靖渝",
		"siteurl": "https://jonyond-lin.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "AIGC"
	},
	{
		"title": "SHAO Qi",
		"imgurl": "/images/friends/qi-shao.jpg",
		"desc": "邵琦",
		"siteurl": "https://www.linkedin.com/in/qi-shao-312164307",
		"weight": 1,
		"enabled": true,
		"category": "Agents & Embodied AI"
	},
	{
		"title": "WANG Aoran",
		"imgurl": "https://wang422003.github.io/assets/img/profile-scholar.jpg",
		"desc": "AI for scientific discovery",
		"siteurl": "https://wang422003.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "AI Foundations & Science"
	},
	{
		"title": "DAI Xinnan",
		"imgurl": "https://ddigimon.github.io/images/profile1.png",
		"desc": "戴鸽",
		"siteurl": "https://ddigimon.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "AI Foundations & Science"
	},
	{
		"title": "ZHANG Hongliang",
		"imgurl": "https://zhang1hongliang.github.io/me.jpg",
		"desc": "张宏亮",
		"siteurl": "https://zhang1hongliang.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "AI Foundations & Science"
	},
	{
		"title": "FENG Chen-Bin",
		"imgurl": "https://fcbfcb1998.github.io/pic/fcb2.jpg",
		"desc": "Computer vision",
		"siteurl": "https://fcbfcb1998.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "Visual Perception"
	},
	{
		"title": "LIAO Fangjian",
		"imgurl": "/images/friends/fangjian-liao.jpg",
		"desc": "廖芳建",
		"ourLab": true,
		"siteurl": "https://hk.linkedin.com/in/fangjian-liao",
		"weight": 1,
		"enabled": true,
		"category": "AIGC"
	},
	{
		"title": "LUO Minxing",
		"imgurl": "https://tony-lowe.github.io/media/authors/me_hu_720df538b1d85b18.webp",
		"desc": "罗敏行",
		"siteurl": "https://tony-lowe.github.io/",
		"weight": 1,
		"enabled": true,
		"category": "AIGC"
	},
	{
		"title": "GAO Zhiqi",
		"imgurl": "/images/friends/zhiqi-gao.jpg",
		"desc": "高治淇",
		"siteurl": "https://www.linkedin.com/in/zhiqi-gao-b06a2a253",
		"weight": 1,
		"enabled": true,
		"category": "Art, Design & HCI"
	},
	{
		"title": "XIE Jianpeng",
		"imgurl": "/images/friends/xie-jianpeng.jpg",
		"desc": "谢建鹏",
		"siteurl": "https://scholar.google.com.hk/citations?user=BKfs8BEAAAAJ",
		"weight": 1,
		"enabled": true,
		"category": "Visual Perception"
	},
	{
		"title": "LIU Ziyu",
		"imgurl": "/images/friends/ziyu-liu.jpg",
		"desc": "刘子瑜",
		"siteurl": "https://www.linkedin.com/in/ziyumioliu",
		"weight": 1,
		"enabled": true,
		"category": "Art, Design & HCI"
	},
	{
		"title": "OUYANG Ziheng",
		"imgurl": "https://ouyangziheng.github.io/assets/img/avatar.png",
		"desc": "欧阳子恒",
		"siteurl": "https://ouyangziheng.github.io/",
		"category": "AIGC",
		"weight": 1,
		"enabled": true
	},
	{
		"title": "Orion",
		"imgurl": "https://avatars.githubusercontent.com/u/105584784?v=4",
		"desc": "@Orion2AI",
		"siteurl": "https://github.com/Orion2AI",
		"category": "AI Foundations & Science",
		"weight": 1,
		"enabled": true
	}
];

// 获取启用的友链并进行排序
export const getEnabledFriends = (): FriendLink[] => {
	const friends = friendsConfig.filter((friend) => friend.enabled);

	if (friendsPageConfig.randomizeSort) {
		return friends.sort(() => Math.random() - 0.5);
	}

	return friends.sort((a, b) => b.weight - a.weight);
};
