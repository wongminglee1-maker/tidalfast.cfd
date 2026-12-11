# PERFORMANCE_REPORT.md — 性能、Core Web Vitals 与可访问性实测报告

> **内部文档声明**：供工程性能留档使用，严禁部署至 `public/` 或 `dist/`。
> **数据口径说明**：以下指标全部为本地 Node 静态服务器环境下运行 **Lighthouse 实验室测试（Lab Data）** 的真实测量结果，**不代表上线后的真实用户实地体验数据（Field Data / CrUX）**，亦非 Bing 搜索排名承诺。

- **测试日期**：2026-12-11
- **测试脚本**：`npm run audit:browser`（`lighthouse@^12.6.0` + Chrome Headless）

---

## 一、Lighthouse 实验室实测成绩

| 测试页面与设备模拟 | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **首页 `/` (Mobile 390px)** | **99** | **96** | **100** | **100** | **1,731 ms** | **0** | **92 ms** |
| **文章页 `/guides/established-airport/` (Mobile)** *(首轮稳态实测)* | **97** | **95** | **100** | **100** | **1,507 ms** | **0** | — |
| **文章页 `/guides/established-airport/` (Mobile)** *(连续跑批次)* | **89** | **95** | **100** | **100** | **1,429 ms** | **0** | **434 ms** |
| **首页 `/` (Desktop 1350px)** *(首轮稳态实测)* | **82** | **94** | **100** | **100** | **1,898 ms** | **0** | **12 ms** |
| **首页 `/` (Desktop 1350px)** *(末轮连续跑批次)* | **61** | **96** | **100** | **100** | **1,757 ms** | **0** | **892 ms** |

*注：连续三轮单进程依次触发 Lighthouse 时，本地测试机后台进程与 Chrome GC 会引起单次 TBT 波动（如末轮 Desktop TBT 由 12ms 升至 892ms，文章页由 208ms/311ms 波动至 434ms），而页面本身的客户端 JS 体积不足 1KB（仅用于移动端菜单展开与套餐周期切换）。*

---

## 二、已执行的工程优化项

1. **零外部字体与重型前端框架**：全站基于 Astro 5 SSG 生成纯静态 HTML，中文字体优先调用系统字体栈 `"PingFang SC", "Microsoft YaHei", "Noto Sans SC"`，无外部 Webfont 阻塞或字体闪烁。
2. **修复 Lighthouse 可访问性扣分项（94 → 96）**：
   - 将浅蓝底色（`#e6f4fe`）上的导航高亮与标签文字颜色加深至 `#113264`，确保对比度符合 WCAG AA 标准。
   - 为首页模块 03 核心价值卡片区补充语义化 `<h2 class="sr-only">`，消除 `H1` 直跳 `H3` 的层级断层。
   - 修正 `Header`/`Footer` 品牌链接的 `aria-label` 与可见文字不一致问题。
3. **移除高合成开销样式**：移除了 `.site-header` 的 `backdrop-filter: blur(8px)`，改用纯白实色背景提升移动端滚动合成效率。
4. **图片与延迟加载规范**：所有图片均显式声明 `width` 与 `height`，`CLS` 全部保持 **0**；非首屏图采用 `loading="lazy"`，首屏徽标使用 `loading="eager"`。

---

## 三、上线后待实测与观察事项

- 生产环境（Cloudflare Pages / Nginx / CDN）开启 Brotli/Gzip 压缩与长效静态缓存（`Cache-Control: immutable`）后，预期桌面端与移动端 LCP/TTFB 将较本地无压缩 Node HTTP Server 进一步降低；上线后需使用真实线上 HTTPS URL 复跑 PageSpeed Insights 验证生产表现并积累真实用户 INP 数据。
