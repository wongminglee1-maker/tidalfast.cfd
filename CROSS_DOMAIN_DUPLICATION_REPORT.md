# CROSS_DOMAIN_DUPLICATION_REPORT.md — 同品牌多域名内容差异化与查重审计报告

> **内部文档声明**：仅供内部 SEO 架构与内容查重核对使用，严禁部署至 `public/` 或 `dist/`。

- **检测日期**：2026-12-11
- **对比对象**：`tidalfast.cfd/dist`（本次站点） vs 同级目录 `../tidalfast.buzz/dist`（企业品牌展示官网）
- **检测脚本**：`scripts/audit-duplication.mjs`（提取 `<main>` 主体可见中文字符序列，剔除共享页眉页脚干扰后计算 **8-gram 汉字序列 Jaccard 相似度与 Containment 包含率**）

---

## 一、跨域定位分工策略

| 域名 | 站点定位 | 差异化重心 |
| --- | --- | --- |
| `https://www.tidalfast.com/` | 品牌主控制台与交易服务站 | 用户登录认证、套餐在线结算、官方客户端下载分发 |
| `https://tidalfast.buzz/` | 企业品牌官网版本 | 企业级品牌介绍与早期框架构建 |
| `https://tidalfast.cfd/` | **官方知识中心、产品选购与网络服务门户** | 核实后的真实资费（Air/Plus/Pro + 永久包）、AnyTLS 与客户端说明、六篇独立深度原创指南（老牌机场/梯子导航/科学上网/VPN加速器/加速器选型/性价比核算） |

注：多域名之间不默认互挂全站友链，待品牌方明确导航策略后再行配置；各站点均使用自引用 Canonical（`https://tidalfast.cfd/...`）。

---

## 二、实测 8-gram 中文重复率检测结果

运行 `npm run audit:duplication`（17 个 `.cfd` 页面对比 14 个 `.buzz` 页面）实测输出如下：

| tidalfast.cfd 路径 | 汉字净量 | 最接近 `tidalfast.buzz` 路由 | 8-gram Jaccard (%) | 8-gram 包含率 (%) |
| --- | --- | --- | --- | --- |
| `/` | 7,274 | `/` | 0.95% | **1.76%** |
| `/pricing/` | 1,625 | `/` | 0.11% | **0.55%** |
| `/network/` | 1,106 | `/` | 0.28% | **1.83%** |
| `/devices/` | 593 | `/guides/iepl-network/` | 0.05% | **0.18%** |
| `/guides/` | 681 | `/` | 0.03% | **0.30%** |
| `/guides/established-airport/` | 2,054 | `/` | 0.09% | **0.35%** |
| `/guides/network-navigation/` | 1,726 | `/about/` | 0.08% | **0.12%** |
| `/guides/network-access/` | 1,966 | `/` | 0.06% | **0.26%** |
| `/guides/vpn-accelerator/` | 1,788 | `/guides/use-cases/` | 0.06% | **0.12%** |
| `/guides/network-accelerator/` | 1,774 | `/guides/use-cases/` | 0.16% | **0.29%** |
| `/guides/value-airport/` | 1,786 | `/` | 0.01% | **0.06%** |
| `/faq/` | 1,107 | `/faq/` | 1.81% | **3.39%** |
| `/about/` | 941 | `/` | 0.45% | **3.44%** |
| `/support/` | 447 | `/` | 0.05% | **0.70%** |
| `/privacy/` | 240 | `/privacy/` | 0.38% | **0.86%** |
| `/terms/` | 225 | `/terms/` | 0.40% | **0.92%** |

- **全站最高 8-gram 包含率**：`3.44%`（远低于 25% 警戒阈值）；**6 篇核心原创文章最高包含率仅 `0.35%`**，证明六篇文章与首页主体具备完全独立的搜索内容价值，并非换色或调序复制品。

---

## 三、验证状态

- **实际完成**：建立并运行跨域自动化查重脚本 `scripts/audit-duplication.mjs`。
- **实际测试通过**：所有页面与 `tidalfast.buzz` 重合率均低于 3.5%，`/privacy/` 与 `/terms/` 设为 `noindex` 防止法务短页索引冲突。
- **未测试（需上线后执行）**：上线后在 Bing Webmaster Tools 中监测 `tidalfast.cfd` 与 `tidalfast.buzz` 是否存在同词自相竞争。
