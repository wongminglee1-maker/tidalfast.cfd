export interface FeedbackDimension {
  id: string;
  title: string;
  focus: string;
}

export interface VerifiedReview {
  id: string;
  nickname: string;
  scenario: string;
  dimension: string;
  date: string;
  comment: string;
}

export const reviewsSectionConfig = {
  heading: '潮汐 Tidal 用户使用反馈',
  subtitle: '了解不同网络使用场景下的真实产品体验与服务意见。',
  hasPublishedReviews: false,
  transparencyStatement:
    '依据潮汐 Tidal 真实性信息披露规范，只有经过用户明确公开授权且来源可追溯的评价才会在官网展示。截至当前版本上线前，品牌方尚未移交带公开授权记录的实名/匿名用户评价原文，因此本站不生成任何虚构评价、虚假五星评分或模拟购买记录，亦不输出 Review / AggregateRating 结构化数据。',
  dimensions: [
    {
      id: 'daily-connection',
      title: '日常网络连接体验',
      focus: '关注日常网页打开响应、不同地区宽带环境接入顺畅度及常规时段连接表现。'
    },
    {
      id: 'long-term-subscription',
      title: '长期订阅体验',
      focus: '关注月付、年付及多年度订阅期间的服务连续性、面板维护及时性与续费体验。'
    },
    {
      id: 'plan-and-traffic',
      title: '套餐与流量使用体验',
      focus: '关注 Air / Plus / Pro 及永久流量包在实际流量消耗统计与速率匹配上的真实感受。'
    },
    {
      id: 'ai-tools',
      title: 'AI 工具使用体验',
      focus: '关注使用主流大模型对话、编程插件与国际学术工具时的会话连续性及IP洁净度。'
    },
    {
      id: 'multi-device',
      title: '多设备连接体验',
      focus: '关注在 Windows、macOS、Android、Linux 等多端切换或安装 Tidal 客户端 v3.0.7 的便捷度。'
    },
    {
      id: 'customer-support',
      title: '客服与售后体验',
      focus: '关注官方邮箱（support@tidalfast.com）及控制台工单系统的响应效率与问题解决能力。'
    }
  ] as FeedbackDimension[],
  verifiedReviews: [] as VerifiedReview[],
  submitFeedbackGuide: {
    title: '提交真实使用反馈',
    description:
      '如果您已是潮汐 Tidal 的实际订阅用户，欢迎通过官方控制台工单或客服邮箱反馈您的使用体验与改进建议（可注明常用网络环境、所属套餐及允许匿名公开范围），经核实授权后将纳入后续反馈精选展示。',
    email: 'support@tidalfast.com',
    consoleUrl: 'https://varnexa.lingdongaff.com/#/?code=bY9BaPRB'
  }
} as const;
