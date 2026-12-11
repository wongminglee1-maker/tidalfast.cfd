export interface NavItem {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: { label: string; href: string }[];
}

export const SITE_URL = 'https://tidalfast.cfd';
export const CANONICAL_HOME = `${SITE_URL}/`;

export const brandInfo = {
  nameZh: '潮汐',
  nameEn: 'Tidal',
  fullName: 'Tidal 潮汐加速',
  siteTitle: '潮汐 Tidal 官网',
  domain: 'tidalfast.cfd',
  canonicalBase: SITE_URL,
  logoPath: '/brand/tidal-wave-v2-192.webp',
  faviconPath: '/favicon.png',
  appleTouchIconPath: '/apple-touch-icon.png',
  ogImagePath: '/brand/tidal-og.png',
  language: 'zh-CN',
  positioning: '专注于国际网络连接与高品质网络加速体验的专业网络加速服务品牌',
  disambiguationNotice:
    '本网站（tidalfast.cfd）为「潮汐 Tidal（Tidal 潮汐加速）」品牌第一方授权官方网站，专注于跨境网络加速、官方产品资料、套餐选购指南与网络知识服务，与同名海外音乐流媒体平台或其他行业机构无任何关联。',
  copyright: 'Tidal © 版权所有 · 潮汐 Tidal 官方门户（tidalfast.cfd）',
  supportEmail: 'support@tidalfast.com',
  legalEffectiveDate: '2025-07-27'
} as const;

export const officialEntries = {
  mainPortalUrl: 'https://www.tidalfast.com/',
  loginUrl: 'https://varnexa.lingdongaff.com/#/?code=bY9BaPRB',
  registerUrl: 'https://varnexa.lingdongaff.com/#/?code=bY9BaPRB',
  purchaseUrl: 'https://www.tidalfast.com/#/subscribe',
  downloadUrl: 'https://www.tidalfast.com/#/download',
  tosUrl: 'https://www.tidalfast.com/#/tos',
  privacyUrl: 'https://www.tidalfast.com/#/privacy-policy',
  supportEmail: 'support@tidalfast.com'
} as const;

export const primaryNav: NavItem[] = [
  { label: '首页', href: '/' },
  { label: '网络服务', href: '/network/' },
  { label: '套餐价格', href: '/pricing/' },
  { label: '应用场景', href: '/#scenarios' },
  { label: '官方指南', href: '/guides/' },
  { label: '常见问题', href: '/faq/' },
  { label: '客服支持', href: '/support/' }
];

export const footerGroups: FooterLinkGroup[] = [
  {
    title: '产品与服务',
    links: [
      { label: '网络服务与线路', href: '/network/' },
      { label: '官方套餐价格', href: '/pricing/' },
      { label: '客户端与多端支持', href: '/devices/' },
      { label: '网络应用场景', href: '/#scenarios' }
    ]
  },
  {
    title: '官方知识中心',
    links: [
      { label: '全部官方指南', href: '/guides/' },
      { label: '老牌机场判断指南', href: '/guides/established-airport/' },
      { label: '科学上网基础知识', href: '/guides/network-access/' },
      { label: '性价比套餐计算', href: '/guides/value-airport/' }
    ]
  },
  {
    title: '支持与合规',
    links: [
      { label: '关于潮汐 Tidal', href: '/about/' },
      { label: '常见问题解答', href: '/faq/' },
      { label: '客服支持中心', href: '/support/' },
      { label: '隐私政策', href: '/privacy/' },
      { label: '服务条款', href: '/terms/' }
    ]
  }
];

export const homeHero = {
  seoTitle: '潮汐 Tidal 官网｜潮汐机场、VPN 加速器与 IEPL 专线服务',
  metaDescription:
    '潮汐 Tidal 官网，专注于 IEPL 跨境专线、灵活流量套餐及多终端网络加速服务。了解潮汐机场套餐价格、节点线路、VPN 使用指南及长期网络连接方案。',
  ogTitle: '潮汐 Tidal 官网｜专业网络加速与灵活流量服务',
  ogDescription:
    '探索潮汐 Tidal 的网络线路、产品套餐、客户端支持及官方使用指南，为不同网络使用场景选择合适的服务。',
  h1: '潮汐 Tidal 官网 — 专业网络加速服务',
  subtitle: '让每一次网络连接，更稳定、更自然、更高效',
  slogan: '专业专线 · 灵活订阅 · 高品质连接',
  paragraphs: [
    '潮汐 Tidal 专注于专业网络加速服务，以 IEPL 跨境专线、灵活流量套餐及多终端连接为核心，面向科学上网、AI 工具、海外影音、远程办公及长期网络使用等不同需求，提供清晰、灵活的网络服务选择。',
    '我们注重网络线路品质、产品使用体验与长期服务价值，让用户能够根据使用频率、流量需求及预算，选择适合自己的网络加速方案。'
  ],
  primaryCta: { label: '查看潮汐套餐', href: '#pricing' },
  secondaryCta: { label: '了解潮汐网络服务', href: '/network/' }
} as const;

export const coreValues = [
  {
    title: 'IEPL 跨境专线',
    summary: '规划低跳数跨境传输骨干路径，缓解常规公网高峰拥塞对连接的影响。'
  },
  {
    title: '灵活流量方案',
    summary: '提供 Air / Plus / Pro 多周期订阅及 128G–512G 永久流量包，按需匹配。'
  },
  {
    title: '多端使用协同',
    summary: '官方客户端 v3.0.7 覆盖桌面与移动系统，并支持标准订阅导入。'
  },
  {
    title: 'AI 应用场景',
    summary: '面向大模型对话、辅助编程与国际科研工作流优化跨境连接连续性。'
  },
  {
    title: '长期服务理念',
    summary: '坚持清晰定价、透明技术边界与第一方持续维护，拒绝夸大宣传。'
  }
] as const;

export const aboutTidalSection = {
  heading: '认识潮汐 Tidal｜专业网络加速服务品牌',
  paragraphs: [
    '潮汐 Tidal（Tidal 潮汐加速）是一家以第一方官方网站直营服务为核心定位的专业网络加速品牌。在跨境协同办公、全球人工智能生产力工具、国际学术文献获取与海外数字内容日益融入日常的今天，用户需要的不是靠短期促销吸引眼球的临时通道，而是结构清晰、协议现代且规则透明的长期网络连接伙伴。',
    '围绕这一原则，潮汐确立了“周期订阅与永久流量并行、官方客户端与标准订阅兼顾、产品事实公开透明”的建设框架。无论是每月仅需处理少量跨区业务的轻量使用者、每天依赖 AI 与云端开发环境的专业工程师，还是需要多终端共享的家庭及小型团队，都能在 Air、Plus、Pro 与不限时永久流量包之间找到成本与性能平衡的方案。',
    '在 tidalfast.cfd 官方门户中，我们不仅完整公开经过核实的产品资费、客户端兼容状态与官方业务控制台入口，还系统编写了覆盖网络协议、线路原理、性价比核算与账号安全指引的六大原创专题文章，帮助每位访客在充分理解技术边界与使用前提的基础上做出理性决策。'
  ]
} as const;

export const fiveAdvantages = [
  {
    index: '01',
    title: '专线网络',
    description:
      '依托跨境专线调度规划，将数据包由国内接入点引入专有传输通道后再送达海外落地节点，尽量减少普通民用公网跨境出口抖动带来的影响。'
  },
  {
    index: '02',
    title: '长期连接',
    description:
      '提供月付、季付、年付、两年付及三年付多档周期方案，配合清晰的服务条款与客服工单体系，注重长期连续使用的可预期性。'
  },
  {
    index: '03',
    title: 'AI 工具应用',
    description:
      '全面覆盖主流人工智能研究工具与研发插件的日常联网场景，同时结合多区域落地调度协助维持会话稳定与IP环境整洁。'
  },
  {
    index: '04',
    title: '灵活流量',
    description:
      '除周期重置套餐外，同步推出 128G、256G 与 512G 永久流量包，一次购入在流量耗尽前长期有效，兼顾低频备用与突发扩容需求。'
  },
  {
    index: '05',
    title: '多端使用',
    description:
      '官方 Tidal 客户端 v3.0.7 已上线 Windows、macOS、Android 与 Linux 版本（iOS 端开发中），并可搭配官方支持的 Clash Mi 导入订阅。'
  }
] as const;

export const vpnAcceleratorOverview = {
  heading: '潮汐 VPN 加速器与专业网络连接方案',
  paragraphs: [
    '许多用户习惯在搜索引擎中以“潮汐 VPN”或“VPN 加速器”检索跨境网络加速服务。从技术实现上看，传统 VPN（如 IPsec、OpenVPN）通常在操作系统网络层建立全流量虚拟隧道，而潮汐采用的是基于 AnyTLS 现代加密技术的代理网络加速架构，并结合智能分流规则仅对目标国际访问进行安全转发。',
    '这种架构既具备传输层加密保护，又能避免境内日常应用因全盘绕行而产生额外延迟。需要客观说明的是，潮汐属于面向合规跨境浏览、办公与学习的代理加速服务，并不等同于传统企业内网全隧道 VPN，也无法提供脱离基础通信规律的完全隐匿追踪保障。'
  ],
  highlights: [
    { label: '核心加密协议', value: 'AnyTLS 加密技术（已在官方服务确认启用）' },
    { label: '流量调度方式', value: '支持规则分流与多地区线路切换，减少无效带宽消耗' },
    { label: '适用法律边界', value: '请在遵守所在地适用法律法规与第三方平台条款前提下使用' }
  ]
} as const;

export const usageScenarios = [
  {
    id: 'ai-tools',
    title: 'AI 工具与科研辅助',
    description:
      '适合日常使用 ChatGPT、Claude、Gemini、GitHub Copilot 及各类海外大模型接口的开发者与研究人员。实际可用性仍取决于用户账号资质、目标平台风控机制及所在地区合规政策。',
    tags: ['大模型对话', '编程辅助', '文献检索']
  },
  {
    id: 'remote-work',
    title: '远程办公与研发协同',
    description:
      '面向跨时区团队文档协作、云端控制台运维、海外代码仓库拉取及国际企业邮件收发，兼顾连续在线工作流与较低的指令交互等待。',
    tags: ['云端协作', '开发镜像', '企业邮箱']
  },
  {
    id: 'global-business',
    title: '国际商务与跨境运营',
    description:
      '服务外贸业务对接、跨境电商店铺后台管理及海外市场情报调研场景，强调工作日稳定连接与区域线路匹配度。',
    tags: ['跨境贸易', 'SaaS 后台', '市场调研']
  },
  {
    id: 'overseas-media',
    title: '海外影音与公开课程',
    description:
      '覆盖国际公开技术讲座、在线教育平台及流媒体浏览需求。需要明确的是，各影音平台的区域解锁与清晰度受平台版权策略、账号归属地及瞬时网络带宽共同影响。',
    tags: ['公开课程', '4K 影音浏览']
  },
  {
    id: 'daily-access',
    title: '日常网络连接与多端切换',
    description:
      '满足个人用户在手机、平板、笔记本与台式机之间的日常浏览与海外资讯阅读需求，配合不限时流量包或 Air 套餐即可轻松启程。',
    tags: ['轻量浏览', '多端同步']
  }
] as const;

export const buyingGuideReasons = {
  heading: '为什么选择潮汐 Tidal 网络加速服务？',
  intro:
    '不同的用户对价格、带宽、并发设备数与流量周期有着截然不同的侧重。潮汐不宣称适合所有人或优于所有同类产品，而是建议您结合以下五个维度理性判断本站方案是否契合自身条件：',
  points: [
    {
      title: '1. 线路与加密清晰度',
      detail: '确认采用 AnyTLS 现代加密技术并围绕跨境专线及多地区调度优化传输路径，无复杂冗余层级。'
    },
    {
      title: '2. 流量与月度预算匹配',
      detail: '周期套餐由 100GB 至 1TB 逐级递进，年付及多年度方案进一步摊薄单月支出；低频用户亦可选购永久流量包避免月度清零浪费。'
    },
    {
      title: '3. 并发设备上限契合家庭或个人',
      detail: 'Air 支持 3 台设备，Plus 扩展至 8 台设备，Pro 与永久流量包则支持不限设备同时在线，覆盖从单人移动办公到小型团队的多样配置。'
    },
    {
      title: '4. 端到端使用门槛低',
      detail: '官方客户端 v3.0.7 与兼容的 Clash Mi 导入方案并存，无需复杂命令行操作即可在常见桌面与移动系统完成接入。'
    },
    {
      title: '5. 服务边界明确不夸大',
      detail: '明确提示本地网络环境与平台风控对实际体验的影响，配备公开客服邮箱与工单入口，适合重视长期规范体验的用户。'
    }
  ]
} as const;

export const onboardingSteps = [
  {
    step: '01',
    title: '访问官网确认信息',
    description:
      '通过潮汐 Tidal 官方门户（tidalfast.cfd）了解套餐规格、客户端兼容性及使用指南，核对官方业务入口域名。'
  },
  {
    step: '02',
    title: '前往控制台注册账号',
    description:
      '点击「登录 / 注册」进入官方认证入口（varnexa.lingdongaff.com），使用常用邮箱或受支持的授权方式创建账号。'
  },
  {
    step: '03',
    title: '选择适合的订阅或流量包',
    description:
      '在订阅中心（tidalfast.com/#/subscribe）根据自身月度流量消耗与终端数量，选购 Air、Plus、Pro 或永久流量包。'
  },
  {
    step: '04',
    title: '下载客户端按指南连接',
    description:
      '前往官方下载中心（tidalfast.com/#/download）获取对应系统版本的 Tidal 客户端 v3.0.7 或按照指南导入订阅后开始使用。'
  }
] as const;
