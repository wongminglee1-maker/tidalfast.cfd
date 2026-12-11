# BRAND_DATA_AUDIT.md — 潮汐 Tidal 官网品牌资料真实性核查报告

> **内部文档声明**：本文件仅供项目内部资料核查与品牌方确认使用，严禁部署至公开网站目录（`public/` 或 `dist/`）。

- **核查日期**：2026-12-11
- **目标域名**：`https://tidalfast.cfd/`
- **参考官网实勘**：通过浏览器实测访问 `https://www.tidalfast.com/`（1440px 桌面端与 390px 移动端，及 `/#/auth`、/#/subscribe`、`/#/download`、`/#/tos`、`/#/privacy-policy`）。
- **统一数据源**：`src/data/brand.ts`、`src/data/plans.ts`、`src/data/network.ts`、`src/data/devices.ts`、`src/data/reviews.ts`、`src/data/faq.ts`、`src/data/articles.ts`、`src/data/seo.ts`。

---

## 一、原始目录与参考官网资料核查结果

1. **本地工作区扫描**：初始目录为空，无本地额外 Markdown 资料。
2. **品牌官方视觉资产核实与本地化**：
   - 官方波纹标识：`https://www.tidalfast.com/brand/tidal-wave-v2-192.webp` -> 已合法下载至 `public/brand/tidal-wave-v2-192.webp`（5,744 bytes）。
   - 官方图标：`https://www.tidalfast.com/apple-touch-icon.png`（5,538 bytes）与 `https://tidalfast.com/images/logo.png`（52,308 bytes）-> 已下载至 `public/apple-touch-icon.png` 与 `public/favicon.png`。
   - 官方色彩方案（来自 `tidalfast.com` 样式表）：主蓝 `#0d74ce`、深面板蓝 `#1565ad`、深海蓝 `#113264`、浅底 `#f5f7fa`、卡片白 `#ffffff`、主文字 `#202020`、辅助文字 `#5b6470`、边框 `#d9e1ea`、强推标签 `#ce2c31`。
3. **遗留候选套餐冲突与排除记录**：
   - 指令第 09 节提供的四款待核实候选套餐（`灵动 · 拂风 ¥20/月 100GB`、`灵动 · 驭浪 ¥50/月 300GB`、`灵动 · 凌霄 ¥180/月 1500GB`、`灵动 · 穿云 ¥99/年 70GB/月`）经与 `https://www.tidalfast.com/` 实际在售产品对比，**确认不属于潮汐 Tidal 正式套餐体系**。
   - 处置方式：本站 `src/data/plans.ts` 已全面采用 `tidalfast.com` 真实在售套餐（Air / Plus / Pro 与 128G / 256G / 512G 永久流量包），并在公开构建产物中严禁出现「灵动」字样（由 `scripts/audit-site.mjs` 自动拦截）。

---

## 二、逐字段数据源、核实状态与公开展示规则

| 类别 | 字段 / 项目 | 数据来源 | 核实状态 | 公开展示策略 |
| --- | --- | --- | --- | --- |
| 品牌基础 | 名称「潮汐」「Tidal」「Tidal 潮汐加速」、域名 `tidalfast.cfd` | 总指令 & 品牌参考官网 | **已确认** | 允许公开展示；附带与同名音乐平台区分声明 |
| 品牌主体 | 成立年份、工商主体全称、创始人、ICP 备案、实体地址 | 缺失（`tidalfast.com` 仅显示 `Tidal © 版权所有`） | **未提供** | **严禁编造**；页脚与 Organization JSON-LD 省略相关字段 |
| 官方入口 | 登录注册 `https://varnexa.lingdongaff.com/#/?code=bY9BaPRB`、购买 `/#/subscribe`、下载 `/#/download` | 委托方指定更新（`loginUrl`/`registerUrl`）& `tidalfast.com` 实测 | **已核实** | 全站登录及注册入口已统一更新为委托方指定链接 |
| 周期套餐 | Air（100GB/月·100Mbps·3设备，月付¥25/年付¥118.80等五周期） | `tidalfast.com` 实测 | **已核实** | 全量展示，禁用 JS 时亦在成本表完整可读 |
| 周期套餐 | Plus（300GB/月·500Mbps·8设备，月付¥35/年付¥199.90等五周期） | `tidalfast.com` 实测 | **已核实** | 全量展示 |
| 周期套餐 | Pro（1TB/月·不限速·不限设备，月付¥55/年付¥299.90等五周期） | `tidalfast.com` 实测 | **已核实** | 全量展示 |
| 永久流量包 | 128G（¥69）、256G（¥99）、512G（¥159），用完前有效、不限速、不限设备 | `tidalfast.com` 实测 | **已核实** | 全量展示；不虚构额外有效期条款 |
| 传输协议 | AnyTLS 加密技术 vs SS 协议 | `tidalfast.com` 全套餐明确标注 **AnyTLS**，未见 **SS** | **AnyTLS 已核实；SS 未确认** | **仅公开宣传 AnyTLS**；不宣称支持 SS 协议 |
| 客户端 | 官方 Tidal 客户端 `v3.0.7`（Win/macOS/Android/Linux 已上线，iOS 开发中）；兼容 Clash Mi | `tidalfast.com/#/download` 实测 | **已核实** | 如实标注各平台状态，仅在官方使用指南中客观介绍 Clash Mi |
| 专线与地区 | IEPL 方向、香港/台湾/日本/新加坡/美国等地区覆盖、1.0 倍率、月重置日 | `tidalfast.com` 仅称“多地区线路”，未公布分国数量与倍率 | **部分待细化** | 展示参考地区方向，**严禁虚构节点数量/在线率/1.0倍率承诺** |
| 测速与评价 | 实测测速截图、六大维度真实用户评价 | 缺失 | **未提供** | **严禁造假**；测速改为客观因素说明，评价改为反馈征集入口，不输出 `Review`/`AggregateRating` JSON-LD |
| 客服渠道 | 邮箱 `support@tidalfast.com`、控制台工单系统 | `tidalfast.com/#/tos` & `/#/privacy-policy` 实测 | **已核实** | 允许公开展示 |
| 法务文本 | 服务条款与隐私政策（`tidalfast.com` 生效日 `2025-07-27`） | `tidalfast.com` 实测 | **通用版已核实，本站独立文本待确认** | `/privacy/` 与 `/terms/` 设为 `noindex` 并引导查阅 `tidalfast.com` 原文 |

---

## 三、执行状态汇总

- **实际完成**：建立 8 个统一 TypeScript 数据源与 `audit-site.mjs` 真实性自动化防线。
- **实际测试通过**：`npm run audit:static` 验证全站 17 个页面无任何禁用夸大词、无遗留「灵动」字样、无未经确认的 SS 协议声明或虚假评价结构化数据。
- **待确认事项**：详见 [PENDING_BRAND_INFORMATION.md](file:///c:/Users/USERR/Desktop/落地页/tidalfast.cfd/PENDING_BRAND_INFORMATION.md)。
