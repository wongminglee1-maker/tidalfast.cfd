export interface FaqItem {
  id: string;
  question: string;
  answerParagraphs: string[];
}

export const faqItems: FaqItem[] = [
  {
    id: 'faq-01',
    question: '潮汐 Tidal 是什么？',
    answerParagraphs: [
      '潮汐 Tidal（Tidal 潮汐加速）是一个面向国际网络连接与专业网络加速需求的服务品牌，以跨境专线调度、AnyTLS 加密传输、灵活的周期订阅与永久流量方案及多终端客户端为核心，服务于远程办公、AI 工具、海外影音与日常跨境访问场景。'
    ]
  },
  {
    id: 'faq-02',
    question: '潮汐机场官网入口是什么？',
    answerParagraphs: [
      '本网站（https://tidalfast.cfd/）是潮汐 Tidal 品牌第一方授权官方网站，专注于品牌介绍、官方产品资料、套餐选购指南与网络知识建设。用户可通过官方登录注册入口（https://varnexa.lingdongaff.com/#/?code=bY9BaPRB）创建或登录账号，并在官方控制台（https://www.tidalfast.com/）完成套餐订阅与客户端下载。'
    ]
  },
  {
    id: 'faq-03',
    question: '潮汐机场怎么样，适合长期使用吗？',
    answerParagraphs: [
      '潮汐以清晰的产品分层（Air / Plus / Pro 与永久流量包）、透明的 AnyTLS 协议架构及多周期订阅设计面向长期日常网络使用需求。实际连接体验会受用户所在地宽带运营商、终端配置、高峰时段及线路负载等因素影响，建议结合自身月度流量消耗选择合适方案进行实际体验。'
    ]
  },
  {
    id: 'faq-04',
    question: '潮汐 VPN 加速器与普通 VPN 有什么区别？',
    answerParagraphs: [
      '传统 VPN（如企业内网使用的 IPsec 或 OpenVPN）通常在网络层接管设备全部流量；而潮汐采用基于 AnyTLS 现代加密技术的代理网络加速架构，结合分流规则仅针对需要跨区访问的流量进行加速与加密传输，兼顾境内访问效率与跨境使用体验，两者在定位与工作机制上存在明显差异。'
    ]
  },
  {
    id: 'faq-05',
    question: '潮汐机场的套餐价格是多少？',
    answerParagraphs: [
      '根据潮汐官方产品价格体系，周期订阅包含三档：Air（100GB/月，100Mbps，3台设备）月付 ¥25.00、年付 ¥118.80；Plus（300GB/月，500Mbps，8台设备）月付 ¥35.00、年付 ¥199.90；Pro（1TB/月，不限速，不限设备）月付 ¥55.00、年付 ¥299.90（另有季付、两年付及三年付可选）。',
      '同时提供三款不限时的永久流量包（一次购买、用完前有效、不限速、不限设备）：128G 售价 ¥69.00、256G 售价 ¥99.00、512G 售价 ¥159.00。最终支付金额以登录官方结算控制台实时显示为准。'
    ]
  },
  {
    id: 'faq-06',
    question: '潮汐属于老牌机场吗？',
    answerParagraphs: [
      '判断一家网络服务商是否属于“老牌机场”，应以可核查的持续运营时间、域名历史与服务记录为准，而不能依赖单方宣传口径。当前品牌官网服务条款标注生效日期为 2025 年 7 月 27 日，但尚未提供正式企业成立年份证明，因此本站不以“多年老牌机场”自我标榜，仅专注于提供当前可验证的产品与长期维护服务。'
    ]
  },
  {
    id: 'faq-07',
    question: '潮汐机场适合 AI 工具、影音及办公使用吗？',
    answerParagraphs: [
      '人工智能生产力工具（如 ChatGPT、Claude、Gemini）、跨境远程办公、国际商务及海外流媒体均是潮汐官方重点服务的网络应用场景。需要说明的是，具体平台能否正常访问还取决于用户账号状态、平台自身地区与风控政策及本地网络环境，建议按实际区域需求选用对应节点方向。'
    ]
  },
  {
    id: 'faq-08',
    question: '如何注册潮汐机场并联系官方客服？',
    answerParagraphs: [
      '用户可通过官方登录注册入口 https://varnexa.lingdongaff.com/#/?code=bY9BaPRB 完成账号注册与登录，并在控制台订阅页选择合适套餐及下载 Tidal 客户端 v3.0.7。如需售后支持、账户咨询或提交服务反馈，可登录控制台提交在线工单，或发送邮件至官方客服邮箱 support@tidalfast.com。'
    ]
  }
];
