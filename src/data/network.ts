export interface RegionOverview {
  id: string;
  nameZh: string;
  nameEn: string;
  areaLabel: string;
  typicalUse: string;
}

export const networkServiceOverview = {
  heading: '潮汐 IEPL 专线与国际网络服务',
  intro:
    '国际网络访问体验不仅取决于落地服务器本身，更取决于数据从用户本地出口跨越边境骨干网的传输路径质量。潮汐 Tidal 将跨境专线传输规划与多地区路线调度相结合，帮助用户降低常规民用公网跨境绕行与拥塞带来的抖动。',
  ieplPoints: [
    {
      title: '什么是 IEPL 跨境专线方向？',
      content:
        'IEPL（International Ethernet Private Line，国际专用以太网线路）是通过运营商专有骨干网建立的点对点跨区传输通道。相比直接暴露于普通公网国际出口的连接方式，专线规划能在核心跨境段落提供更有序的路由路径。'
    },
    {
      title: '客观影响实际网络质量的因素',
      content:
        '必须客观指出，任何专线服务都无法消除物理距离与外部环境变量的影响。用户本地宽带运营商（电信/联通/移动）、家庭 Wi-Fi 或蜂窝信号强弱、晚高峰本地出口并发以及海外目标服务器自身负载，都会共同决定端到端的真实延迟与速度。因此，潮汐从不宣称“永久稳定”或“绝对零延迟”。'
    },
    {
      title: '核实支持：AnyTLS 现代加密技术',
      content:
        '经核实潮汐官方服务页面（tidalfast.com），潮汐当前全部订阅套餐（Air / Plus / Pro）及永久流量包均采用 AnyTLS 加密传输技术以保障传输链路安全与识别稳定性。早期非官方资料中提及的 SS 协议支持情况目前尚未获官方公开确认，本站仅陈述已核实的 AnyTLS 支持状态。'
    }
  ]
} as const;

export const nodeRegionsOverview = {
  heading: '潮汐机场节点与网络地区覆盖',
  intro:
    '潮汐官方资料强调“全球原生 IP”与“多地区线路与调度策略”，旨在满足 AI 工具、国际商务与流媒体等跨区访问需求。基于常规跨境网络业务方向，用户通常会关注以下五个主流区域：',
  regions: [
    {
      id: 'hk',
      nameZh: '香港',
      nameEn: 'Hong Kong',
      areaLabel: '东亚近港枢纽',
      typicalUse: '地理距离近、交互延迟相对较低，常用于日常网页浏览、即时通讯与亚太办公同步。'
    },
    {
      id: 'tw',
      nameZh: '台湾',
      nameEn: 'Taiwan',
      areaLabel: '东亚区域节点',
      typicalUse: '适合繁体中文生态资源访问、区域流媒体浏览及东亚跨境日常连接备选。'
    },
    {
      id: 'jp',
      nameZh: '日本',
      nameEn: 'Japan',
      areaLabel: '东北亚方向',
      typicalUse: '适用于亚太区研发文档检索、云端开发资源访问及日常跨区娱乐连接。'
    },
    {
      id: 'sg',
      nameZh: '新加坡',
      nameEn: 'Singapore',
      areaLabel: '东南亚核心枢纽',
      typicalUse: '服务东南亚国际商务协作、企业 SaaS 工具及特定海外人工智能服务地区接入。'
    },
    {
      id: 'us',
      nameZh: '美国',
      nameEn: 'United States',
      areaLabel: '北美主流区域',
      typicalUse: '面向北美人工智能大模型平台、国际学术数据库、开源社区与境外企业服务。'
    }
  ] as RegionOverview[],
  honestyNotice:
    '重要核实声明：潮汐官方公开展示页面（tidalfast.com）当前仅说明提供“多地区线路与调度策略”，未公开逐国家节点的实时数量、节点倍率（如 1.0 倍率）或 IEPL 节点占比明细。本站严格遵守事实原则，不虚构具体节点总数、在线率百分比或模拟实时延迟状态，最终可用节点列表以用户登录控制台后同步的实时订阅信息为准。'
};

export const speedtestTransparency = {
  heading: '潮汐网络连接体验与线路表现',
  hasVerifiedSpeedtest: false,
  summary:
    '当前项目资料库暂未收录由品牌方提供且附带完整测试时间、本地宽带环境、测试地点与目标节点的实测测速截图。潮汐拒绝制作虚假测速图表充当实测证据，以下列出用户在真实环境下评估线路表现时的参考维度：',
  evaluationMetrics: [
    {
      metric: '首跳连接与握手耗时',
      explanation: '反映本地运营商网络接入入口时的质量与协议握手效率，受本地 Wi-Fi、有线带宽及本地出口影响明显。'
    },
    {
      metric: '高峰时段连续吞吐稳定性',
      explanation: '建议在工作日晚间 20:00–23:00 常见高峰时段，结合实际打开网页、AI 响应与高清视频缓冲测试真实可用性。'
    },
    {
      metric: '不同区域节点的业务适配度',
      explanation: '近距离节点通常响应更快，而面向特定 AI 或海外服务时，匹配目标业务所在大区节点往往更重要。'
    }
  ]
} as const;
