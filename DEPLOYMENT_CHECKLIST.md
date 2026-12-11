# DEPLOYMENT_CHECKLIST.md — tidalfast.cfd 生产部署与上线检查清单

> **内部文档声明**：上线操作清单，严禁部署至 `public/` 或 `dist/`。

---

## 一、部署前构建与文件隔离检查（已完成）

- [x] `npm run check`：TypeScript 与 Astro 模板诊断 0 错误、0 警告。
- [x] `npm run build`：生成 `dist/` 全静态文件与 `dist/sitemap.xml`（14 个规范 URL）。
- [x] `npm run audit:static`：全站 17 个 HTML 路由均通过静态 SEO 与事实性审计。
- [x] 内部文档隔离：项目根目录的 10 份 `*.md` 报告均未放入 `public/` 或 `dist/`，不会随静态产物发布。

---

## 二、生产托管与 HTTP 规范化配置（待部署执行）

1. **构建命令与输出目录**
   - Build Command：`npm run build`
   - Output Directory：`dist`
2. **HTTPS 与 301 重定向配置**
   - 若托管于 Cloudflare Pages / Netlify：已内置 [public/_redirects](file:///c:/Users/USERR/Desktop/落地页/tidalfast.cfd/public/_redirects)，自动将 `http://tidalfast.cfd/*`、`https://www.tidalfast.cfd/*`、`http://www.tidalfast.cfd/*` 301 跳转至 `https://tidalfast.cfd/:splat`。
   - 若自建 Nginx 部署，请配置：
     - `http://` 301 重定向至 `https://tidalfast.cfd$request_uri`
     - `www.tidalfast.cfd` 301 重定向至 `https://tidalfast.cfd$request_uri`
     - `error_page 404 /404.html;` 确保不存在路径返回**真实 HTTP 404 状态码**（勿回退返回 200）。
3. **缓存与压缩建议**
   - 启用 Brotli 与 Gzip 文本压缩。
   - `/_astro/*` 哈希静态资源设置 `Cache-Control: public, max-age=31536000, immutable`。

---

## 三、Bing Webmaster Tools 与 IndexNow 上线接入步骤（待部署执行）

1. **验证 Bing 站长平台**
   - 登录 [Bing Webmaster Tools](https://www.bing.com/webmasters/)，添加属性 `https://tidalfast.cfd/`。
   - 选择 HTML Meta Tag 验证方式，将 `content` 验证码填入生产环境 `.env` 变量 `PUBLIC_BING_SITE_VERIFICATION=` 后重新执行 `npm run build` 并部署。
2. **提交 Sitemap**
   - 上线后确认 `https://tidalfast.cfd/robots.txt` 与 `https://tidalfast.cfd/sitemap.xml` 可正常返回 HTTP 200。
   - 在 Bing Webmaster Tools 中提交 `https://tidalfast.cfd/sitemap.xml`。
3. **验证并触发 IndexNow**
   - 确认 `https://tidalfast.cfd/7f4c9a2e8b1d6f03a5c8e2d9b41730f6.txt` 返回内容为 `7f4c9a2e8b1d6f03a5c8e2d9b41730f6`（HTTP 200）。
   - 执行 `npm run indexnow` 向 IndexNow 端点提交实际新增或更新的 14 个规范 URL（仅在内容发生真实变更后提交，勿机械重复推送）。
4. **Bing 站点扫描与抓取检查**
   - 使用 Bing「URL 检查」测试首页 `/` 及核心文章页 `/guides/established-airport/`、`/guides/network-access/` 的实时抓取与渲染 HTML。
   - 确认 Canonical 被正确识别为 `https://tidalfast.cfd/...` 且无抓取阻塞。
