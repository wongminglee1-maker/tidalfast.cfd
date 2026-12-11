export type BillingCycleId = 'monthly' | 'quarterly' | 'yearly' | 'biennial' | 'triennial';

export interface BillingCycleMeta {
  id: BillingCycleId;
  label: string;
  months: number;
  note?: string;
}

export interface CyclePrice {
  cycle: BillingCycleId;
  totalPriceCny: number;
  monthlyEquivalentCny: number;
  originalPriceCny?: number;
  savingsCny?: number;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  tagline: string;
  featured?: boolean;
  badgeText?: string;
  monthlyTrafficGb: number;
  trafficDisplay: string;
  speedDisplay: string;
  deviceLimitDisplay: string;
  ctaLabel: string;
  features: string[];
  prices: Record<BillingCycleId, CyclePrice>;
}

export interface PermanentTrafficPack {
  id: string;
  name: string;
  trafficGb: number;
  trafficDisplay: string;
  priceCny: number;
  featured?: boolean;
  badgeText?: string;
  validity: string;
  speedDisplay: string;
  deviceLimitDisplay: string;
  summary: string;
  features: string[];
}

export const billingCycles: BillingCycleMeta[] = [
  { id: 'yearly', label: '年付', months: 12, note: '官方页面标注五折参考期' },
  { id: 'monthly', label: '月付', months: 1 },
  { id: 'quarterly', label: '季付', months: 3 },
  { id: 'biennial', label: '两年付', months: 24, note: '长期周期参考' },
  { id: 'triennial', label: '三年付', months: 36, note: '三年周期参考' }
];

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'air',
    name: 'Air',
    tagline: '轻量入门',
    monthlyTrafficGb: 100,
    trafficDisplay: '100 GB / 月',
    speedDisplay: '100 Mbps',
    deviceLimitDisplay: '3 台设备同时在线',
    ctaLabel: '选择 Air',
    features: [
      '性能：轻量线路，满足日常稳定浏览',
      '安全：AnyTLS 加密技术，保护传输隐私',
      '适用：流媒体、AI 工具与日常办公场景',
      '定位：适合个人轻度日常联网与入门体验'
    ],
    prices: {
      monthly: { cycle: 'monthly', totalPriceCny: 25.0, monthlyEquivalentCny: 25.0 },
      quarterly: {
        cycle: 'quarterly',
        totalPriceCny: 59.21,
        monthlyEquivalentCny: 19.74,
        originalPriceCny: 75.0,
        savingsCny: 15.79
      },
      yearly: {
        cycle: 'yearly',
        totalPriceCny: 118.8,
        monthlyEquivalentCny: 9.9,
        originalPriceCny: 300.0,
        savingsCny: 181.2
      },
      biennial: {
        cycle: 'biennial',
        totalPriceCny: 165.6,
        monthlyEquivalentCny: 6.9,
        originalPriceCny: 600.0,
        savingsCny: 434.4
      },
      triennial: {
        cycle: 'triennial',
        totalPriceCny: 176.4,
        monthlyEquivalentCny: 4.9,
        originalPriceCny: 900.0,
        savingsCny: 723.6
      }
    }
  },
  {
    id: 'plus',
    name: 'Plus',
    tagline: '重度使用',
    featured: true,
    badgeText: '最受欢迎',
    monthlyTrafficGb: 300,
    trafficDisplay: '300 GB / 月',
    speedDisplay: '500 Mbps',
    deviceLimitDisplay: '8 台设备同时在线',
    ctaLabel: '选择 Plus',
    features: [
      '性能：优质线路资源，500 Mbps 高速响应',
      '安全：AnyTLS 加密技术，保护传输隐私',
      '适用：流媒体、AI 工具与高频跨境办公',
      '定位：适合影音娱乐与 AI 生产力重度用户'
    ],
    prices: {
      monthly: { cycle: 'monthly', totalPriceCny: 35.0, monthlyEquivalentCny: 35.0 },
      quarterly: {
        cycle: 'quarterly',
        totalPriceCny: 89.7,
        monthlyEquivalentCny: 29.9,
        originalPriceCny: 105.0,
        savingsCny: 15.3
      },
      yearly: {
        cycle: 'yearly',
        totalPriceCny: 199.9,
        monthlyEquivalentCny: 16.66,
        originalPriceCny: 420.0,
        savingsCny: 220.1
      },
      biennial: {
        cycle: 'biennial',
        totalPriceCny: 269.9,
        monthlyEquivalentCny: 11.25,
        originalPriceCny: 840.0,
        savingsCny: 570.1
      },
      triennial: {
        cycle: 'triennial',
        totalPriceCny: 299.9,
        monthlyEquivalentCny: 8.33,
        originalPriceCny: 1260.0,
        savingsCny: 960.1
      }
    }
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: '家庭共享',
    monthlyTrafficGb: 1024,
    trafficDisplay: '1 TB / 月（1024 GB）',
    speedDisplay: '不限速',
    deviceLimitDisplay: '不限设备同时在线',
    ctaLabel: '选择 Pro',
    features: [
      '性能：优质线路资源，月享 1 TB 充裕流量',
      '安全：AnyTLS 加密技术，保护传输隐私',
      '适用：流媒体、AI 工具、大文件与团队办公',
      '定位：适合家庭成员共享或小型研发团队使用'
    ],
    prices: {
      monthly: { cycle: 'monthly', totalPriceCny: 55.0, monthlyEquivalentCny: 55.0 },
      quarterly: {
        cycle: 'quarterly',
        totalPriceCny: 134.02,
        monthlyEquivalentCny: 44.67,
        originalPriceCny: 165.0,
        savingsCny: 30.98
      },
      yearly: {
        cycle: 'yearly',
        totalPriceCny: 299.9,
        monthlyEquivalentCny: 24.99,
        originalPriceCny: 660.0,
        savingsCny: 360.1
      },
      biennial: {
        cycle: 'biennial',
        totalPriceCny: 399.9,
        monthlyEquivalentCny: 16.66,
        originalPriceCny: 1320.0,
        savingsCny: 920.1
      },
      triennial: {
        cycle: 'triennial',
        totalPriceCny: 469.9,
        monthlyEquivalentCny: 13.05,
        originalPriceCny: 1980.0,
        savingsCny: 1510.1
      }
    }
  }
];

export const permanentTrafficPacks: PermanentTrafficPack[] = [
  {
    id: 'pack-128g',
    name: '128G 永久流量包',
    trafficGb: 128,
    trafficDisplay: '128 GB 永久流量',
    priceCny: 69.0,
    validity: '一次购买，流量用完前有效',
    speedDisplay: '不限速',
    deviceLimitDisplay: '不限设备同时在线',
    summary: '适合临时补充流量、差旅应急或低频轻量备用场景。',
    features: [
      '计费方式：一次购买，流量耗尽前持续有效',
      '安全协议：AnyTLS 加密传输，不限速、不限设备',
      '适用场景：短期出差、低频查询与主线备用'
    ]
  },
  {
    id: 'pack-256g',
    name: '256G 永久流量包',
    trafficGb: 256,
    trafficDisplay: '256 GB 永久流量',
    priceCny: 99.0,
    validity: '一次购买，流量用完前有效',
    speedDisplay: '不限速',
    deviceLimitDisplay: '不限设备同时在线',
    summary: '兼顾弹性周期与单位流量单价，适合间歇性办公与中度备用。',
    features: [
      '计费方式：一次购买，流量耗尽前持续有效',
      '安全协议：AnyTLS 加密传输，多地区路线可选',
      '适用场景：流媒体、AI 工具与弹性办公连接'
    ]
  },
  {
    id: 'pack-512g',
    name: '512G 永久流量包',
    trafficGb: 512,
    trafficDisplay: '512 GB 永久流量',
    priceCny: 159.0,
    featured: true,
    badgeText: '最受欢迎',
    validity: '一次购买，流量用完前有效',
    speedDisplay: '不限速',
    deviceLimitDisplay: '不限设备同时在线',
    summary: '单位成本低至约 ¥0.31/GB，适合多设备跨周期长期备用。',
    features: [
      '计费方式：一次购买，流量耗尽前持续有效',
      '安全协议：AnyTLS 加密传输，不限速、不限设备',
      '适用场景：多终端长期备用与跨年度弹性消耗'
    ]
  }
];

export const pricingVerificationNote =
  '以上展示的 Air、Plus、Pro 周期订阅及 128G / 256G / 512G 永久流量包数据，均核实自潮汐 Tidal 官方服务页面（tidalfast.com）；实际活动折扣与结算金额以用户登录官方控制台结算时显示为准。月度流量具体重置日（自然月 1 日或账单日顺延）及各节点倍率规则以控制台实时说明为准。';

export function formatUnitCost(priceCny: number, trafficGb: number): string {
  return `¥${(priceCny / trafficGb).toFixed(2)} / GB`;
}

export const planSelectionGuide = [
  {
    scenario: '日常轻量浏览与初次订阅',
    recommendation: 'Air 套餐（100 GB / 月 · 100 Mbps · 3 台设备）',
    detail:
      '如果日常主要用于网页信息检索、国际邮件、文本类 AI 对话与偶尔视频浏览，100GB/月已足够宽裕。年付折合 ¥9.90/月（总价 ¥118.80），适合个人单人常规使用。'
  },
  {
    scenario: '长期办公、高频 AI 与高清影音',
    recommendation: 'Plus 套餐（300 GB / 月 · 500 Mbps · 8 台设备）',
    detail:
      '针对需要频繁拉取代码仓库、参加海外视频会议、使用多端开发工具或日常观看高清流媒体的用户，300GB 月度配额与 500Mbps 速率更为从容，年付折合 ¥16.66/月。'
  },
  {
    scenario: '大流量研发、家庭共享与不限设备数',
    recommendation: 'Pro 套餐（1 TB / 月 · 不限速 · 不限设备）',
    detail:
      '当家庭成员共同使用或工作流涉及大型容器镜像、数据集下载及超过 8 台设备同时在线时，Pro 套餐提供不限速与不限并发设备的弹性空间，年付每 GB 成本低至约 ¥0.02。'
  },
  {
    scenario: '非连续使用或作为备用线路',
    recommendation: '永久流量包（128G ¥69 / 256G ¥99 / 512G ¥159）',
    detail:
      '若并非每月都需要高频联网，周期清零往往造成额度闲置。永久流量包采用一次购入、用完前持续有效的规则，且同样不限速、不限设备数量，是低频用户的务实之选。'
  }
] as const;

export const legacyPlanAuditNote =
  '内部核查说明：早期委托资料中附带“灵动”前缀的四款参考方案（拂风/驭浪/凌霄/穿云）经核实不属于潮汐 Tidal 官方实际产品线，已全部从本站公开产品体系中移除并替换为 tidalfast.com 真实在售套餐。';
