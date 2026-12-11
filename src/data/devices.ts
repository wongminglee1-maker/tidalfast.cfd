export interface ClientPlatformItem {
  id: string;
  platform: string;
  clientName: string;
  status: 'available' | 'in_development';
  statusBadge: string;
  description: string;
}

export const clientDownloadOverview = {
  heading: '潮汐客户端下载与多终端使用',
  officialVersion: 'v3.0.7',
  officialDownloadUrl: 'https://www.tidalfast.com/#/download',
  intro:
    '潮汐 Tidal 官方提供自研客户端（当前公开版本 v3.0.7）以简化登录、订阅同步与节点切换流程；同时在官方下载页中也列出了兼容第三方客户端 Clash Mi 的订阅导入说明。所有客户端安装包与教程入口均建议直接通过潮汐官方下载中心获取，避免从非官方网盘或未知论坛下载被篡改的程序。',
  platforms: [
    {
      id: 'windows',
      platform: 'Windows 桌面端',
      clientName: 'Tidal 官方客户端 v3.0.7',
      status: 'available',
      statusBadge: '官方已上线',
      description: '适配日常办公电脑与桌面工作站，支持登录后自动同步订阅列表与 AnyTLS 安全连接。'
    },
    {
      id: 'macos',
      platform: 'macOS 桌面端',
      clientName: 'Tidal 官方客户端 v3.0.7',
      status: 'available',
      statusBadge: '官方已上线',
      description: '适配 MacBook 及桌面开发设计环境，兼顾浏览器、命令行工具及远程协作应用。'
    },
    {
      id: 'android',
      platform: 'Android 移动端',
      clientName: 'Tidal 官方客户端 v3.0.7',
      status: 'available',
      statusBadge: '官方已上线',
      description: '支持主流 Android 手机与平板设备，满足外出移动办公与日常跨境浏览。'
    },
    {
      id: 'linux',
      platform: 'Linux 桌面与开发端',
      clientName: 'Tidal 官方客户端 v3.0.7',
      status: 'available',
      statusBadge: '官方已上线',
      description: '为 Linux 开发者与研究工作站提供统一桌面接入体验。'
    },
    {
      id: 'ios',
      platform: 'iOS 移动端',
      clientName: 'Tidal iOS 客户端',
      status: 'in_development',
      statusBadge: '官方标注：开发中',
      description:
        '根据 tidalfast.com 下载页最新状态，潮汐官方 iOS 原生客户端目前处于开发中。iOS 用户在正式发布前可留意官方下载页说明或通过控制台提供的兼容订阅导入方案接入。'
    }
  ] as ClientPlatformItem[],
  compatibleImportNote: {
    title: '官方标注兼容客户端：Clash Mi',
    summary:
      '除官方 Tidal 客户端外，潮汐官方下载中心明确说明支持将订阅导入第三方开源客户端 Clash Mi 使用（适用于偏好手动规则分流或当前需使用兼容客户端的终端环境）。本站仅在官方使用指南范围内客观说明该支持事实，不设立第三方软件推荐专区。'
  },
  deviceLimitsSummary: [
    { plan: 'Air 套餐', limit: '最多 3 台设备同时在线' },
    { plan: 'Plus 套餐', limit: '最多 8 台设备同时在线' },
    { plan: 'Pro 套餐 / 永久流量包', limit: '不限设备同时在线（遵循公平合理使用条款）' }
  ]
} as const;
