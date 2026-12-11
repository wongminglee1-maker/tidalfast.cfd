import { SITE_URL, brandInfo, homeHero } from './brand';
import type { OfficialArticle } from './articles';
import { faqItems } from './faq';

export interface PageSeoMeta {
  path: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  noindex?: boolean;
  keywordsFocus: string[];
}

export interface KeywordMappingEntry {
  range: string;
  group: string;
  keywords: string[];
  targetUrl: string;
  intent: string;
}

export const pageSeoMap: Record<string, PageSeoMeta> = {
  home: {
    path: '/',
    title: homeHero.seoTitle,
    description: homeHero.metaDescription,
    ogTitle: homeHero.ogTitle,
    ogDescription: homeHero.ogDescription,
    keywordsFocus: [
      '潮汐',
      'Tidal',
      '潮汐机场',
      '潮汐官网',
      'Tidal官网',
      'Tidal机场',
      '潮汐VPN',
      'Tidal VPN',
      '潮汐加速',
      '潮汐加速器',
      '潮汐机场推荐',
      'Tidal潮汐加速'
    ]
  },
  pricing: {
    path: '/pricing/',
    title: '潮汐套餐价格与永久流量包方案｜潮汐 Tidal 官网',
    description:
      '查看潮汐 Tidal 官方确认的 Air、Plus、Pro 月付至三年付套餐价格、流量额度、设备上限，以及 128G/256G/512G 不限时永久流量包与每 GB 成本分析。',
    keywordsFocus: [
      '潮汐套餐价格',
      '潮汐机场套餐',
      '潮汐机场价格',
      '潮汐机场月付',
      '潮汐机场年付',
      '潮汐不限时流量包',
      '潮汐机场流量套餐',
      '潮汐订阅',
      '灵活流量机场'
    ]
  },
  network: {
    path: '/network/',
    title: '潮汐 IEPL 专线与国际网络线路服务｜潮汐 Tidal 官网',
    description:
      '了解潮汐 Tidal IEPL 跨境专线方向、AnyTLS 加密技术、香港/台湾/日本/新加坡/美国等参考网络地区覆盖与影响连接体验的客观因素。',
    keywordsFocus: [
      '潮汐IEPL专线',
      'IEPL专线机场',
      '潮汐节点',
      '潮汐机场节点地区',
      '潮汐网络线路',
      '潮汐AnyTLS协议',
      '高品质网络加速器'
    ]
  },
  devices: {
    path: '/devices/',
    title: '潮汐客户端下载与多终端使用指南｜潮汐 Tidal 官网',
    description:
      '了解潮汐 Tidal 官方客户端 v3.0.7 对 Windows、macOS、Android、Linux 的支持情况（iOS 开发中），以及官方兼容 Clash Mi 导入与多设备在线数说明。',
    keywordsFocus: [
      '潮汐客户端',
      '潮汐客户端下载',
      '潮汐Clash',
      '多设备网络连接',
      '潮汐机场使用教程'
    ]
  },
  guides: {
    path: '/guides/',
    title: '潮汐 Tidal 官方知识中心与使用指南｜潮汐机场教程',
    description:
      '浏览潮汐 Tidal 第一方原创网络知识中心：涵盖老牌机场判断、梯子导航入口核验、科学上网基础、VPN 加速器原理、网络加速器选型与性价比成本计算。',
    keywordsFocus: [
      '潮汐机场使用教程',
      '科学上网指南',
      '网络加速器推荐',
      '性价比机场推荐',
      '专业网络加速服务'
    ]
  },
  faq: {
    path: '/faq/',
    title: '潮汐机场常见问题与官方解答 FAQ｜潮汐 Tidal 官网',
    description:
      '解答潮汐 Tidal 是什么、官网入口、套餐价格、AnyTLS 与普通 VPN 区别、AI 工具与办公适用性及客服支持方式等八大核心常见问题。',
    keywordsFocus: [
      '潮汐机场怎么样',
      '潮汐机场好用吗',
      '潮汐机场稳定吗',
      '潮汐机场适合长期使用吗',
      '潮汐VPN官网'
    ]
  },
  support: {
    path: '/support/',
    title: '潮汐官网入口、注册流程与官方客服支持｜潮汐 Tidal',
    description:
      '获取潮汐 Tidal 核实后的官方注册登录入口、套餐订阅控制台、客户端下载页及客服支持渠道（support@tidalfast.com 与工单系统）。',
    keywordsFocus: ['潮汐机场官网入口', '潮汐机场注册', '潮汐机场客服', '潮汐机场官网']
  },
  about: {
    path: '/about/',
    title: '关于潮汐 Tidal（Tidal 潮汐加速）｜官方品牌介绍',
    description:
      '了解潮汐 Tidal 品牌授权定位、专业网络加速服务理念、第一方官方网站与同名品牌区分说明及长期服务方向。',
    keywordsFocus: ['潮汐官网', 'Tidal机场官网', 'Tidal潮汐加速', '专业网络加速服务']
  },
  privacy: {
    path: '/privacy/',
    title: '隐私政策说明｜潮汐 Tidal 官网',
    description: '查阅潮汐 Tidal 官方隐私政策核心摘要与 tidalfast.com 正式隐私政策原文入口。',
    noindex: true,
    keywordsFocus: []
  },
  terms: {
    path: '/terms/',
    title: '服务条款说明｜潮汐 Tidal 官网',
    description: '查阅潮汐 Tidal 官方服务条款要点与 tidalfast.com 正式条款全文入口。',
    noindex: true,
    keywordsFocus: []
  }
};

export const sixtyKeywordGroups: KeywordMappingEntry[] = [
  {
    range: '001–010',
    group: '品牌核心词',
    keywords: ['潮汐', 'Tidal', '潮汐机场', '潮汐官网', 'Tidal官网', 'Tidal机场', '潮汐VPN', 'Tidal VPN', '潮汐加速', '潮汐加速器'],
    targetUrl: '/, /about/',
    intent: '品牌导航与官方网站权威确认'
  },
  {
    range: '011–020',
    group: '品牌产品词',
    keywords: [
      '潮汐机场推荐',
      '潮汐机场官网',
      '潮汐VPN官网',
      'Tidal机场官网',
      'Tidal潮汐加速',
      '潮汐IEPL专线',
      '潮汐节点',
      '潮汐订阅',
      '潮汐套餐价格',
      '潮汐网络加速器'
    ],
    targetUrl: '/, /pricing/, /network/',
    intent: '品牌直营服务、专线特性与套餐产品调研'
  },
  {
    range: '021–030',
    group: '品牌长尾词',
    keywords: [
      '潮汐机场怎么样',
      '潮汐机场好用吗',
      '潮汐机场稳定吗',
      '潮汐机场适合长期使用吗',
      '潮汐机场官网入口',
      '潮汐机场注册',
      '潮汐客户端下载',
      '潮汐客户端',
      '潮汐Clash',
      '潮汐AnyTLS协议'
    ],
    targetUrl: '/faq/, /support/, /devices/, /network/',
    intent: '可靠性核验、客户端兼容、协议查询与账号入口引导'
  },
  {
    range: '031–040',
    group: '产品购买与服务词',
    keywords: [
      '潮汐机场套餐',
      '潮汐机场价格',
      '潮汐机场月付',
      '潮汐机场年付',
      '潮汐不限时流量包',
      '潮汐机场节点地区',
      '潮汐机场使用教程',
      '潮汐机场客服',
      '潮汐机场流量套餐',
      '潮汐网络线路'
    ],
    targetUrl: '/pricing/, /network/, /guides/, /support/',
    intent: '直接选型对比、永久流量包查看与客服使用指南'
  },
  {
    range: '041–050',
    group: '通用拓展关键词',
    keywords: ['老牌机场', '老牌机场推荐', '梯子导航', '科学上网', '科学上网指南', 'VPN加速器', 'VPN加速器推荐', '网络加速器', '网络加速器推荐', '性价比机场'],
    targetUrl: '/guides/established-airport/, /guides/network-navigation/, /guides/network-access/, /guides/vpn-accelerator/, /guides/network-accelerator/, /guides/value-airport/',
    intent: '六大独立原创专题知识检索与自然转化'
  },
  {
    range: '051–060',
    group: '应用场景拓展词',
    keywords: [
      '性价比机场推荐',
      '稳定机场推荐',
      'IEPL专线机场',
      '长期使用机场',
      '高品质网络加速器',
      'AI工具网络加速',
      '远程办公网络加速',
      '多设备网络连接',
      '灵活流量机场',
      '专业网络加速服务'
    ],
    targetUrl: '/#scenarios, /network/, /devices/, /pricing/, /guides/value-airport/',
    intent: 'AI 工具、远程办公与多端灵活流量场景匹配'
  }
];

export function buildCanonicalUrl(path: string): string {
  if (path === '/') return `${SITE_URL}/`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized.endsWith('/') ? normalized : `${normalized}/`}`;
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: brandInfo.fullName,
    alternateName: [brandInfo.nameZh, brandInfo.nameEn, brandInfo.siteTitle],
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}${brandInfo.logoPath}`
    },
    email: brandInfo.supportEmail,
    sameAs: ['https://www.tidalfast.com/']
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: brandInfo.siteTitle,
    alternateName: brandInfo.fullName,
    url: `${SITE_URL}/`,
    inLanguage: brandInfo.language,
    publisher: {
      '@id': `${SITE_URL}/#organization`
    }
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path)
    }))
  };
}

export function buildFaqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answerParagraphs.join(' ')
      }
    }))
  };
}

export function buildArticleJsonLd(article: OfficialArticle) {
  const canonicalUrl = buildCanonicalUrl(article.url);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl
    },
    headline: article.h1,
    description: article.metaDescription,
    image: [`${SITE_URL}${article.diagram.src}`],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: brandInfo.language,
    author: {
      '@type': 'Organization',
      name: brandInfo.fullName,
      url: `${SITE_URL}/`
    },
    publisher: {
      '@id': `${SITE_URL}/#organization`
    }
  };
}
