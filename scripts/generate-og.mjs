import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const root = process.cwd();
const logoPath = path.join(root, 'public', 'brand', 'tidal-wave-v2-192.webp');
const outPath = path.join(root, 'public', 'brand', 'tidal-og.png');

const chromeCandidates = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
];
const executablePath = chromeCandidates.find((p) => fs.existsSync(p));
if (!executablePath) {
  throw new Error('No Chromium executable found for OG image generation.');
}

const logoDataUri = `data:image/webp;base64,${fs.readFileSync(logoPath).toString('base64')}`;

const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 630px;
    background: linear-gradient(135deg, #113264 0%, #1565ad 60%, #0d74ce 100%);
    font-family: "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif;
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 56px;
  }
  .card {
    width: 100%;
    height: 100%;
    border-radius: 28px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(213, 239, 255, 0.28);
    padding: 54px 60px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .brand { display: flex; align-items: center; gap: 20px; }
  .brand img { width: 72px; height: 72px; border-radius: 16px; background: #fff; padding: 6px; }
  .brand-title { font-size: 32px; font-weight: 700; letter-spacing: 0.01em; }
  .brand-domain { font-size: 20px; color: #d5efff; margin-top: 4px; }
  h1 { font-size: 54px; line-height: 1.2; font-weight: 700; margin-bottom: 18px; }
  p { font-size: 26px; color: #e6f4fe; line-height: 1.5; }
  .pills { display: flex; gap: 14px; }
  .pill {
    padding: 10px 20px;
    border-radius: 999px;
    background: rgba(255,255,255,0.16);
    border: 1px solid rgba(255,255,255,0.28);
    font-size: 18px;
    font-weight: 600;
    color: #ffffff;
  }
</style>
</head>
<body>
  <div class="card">
    <div class="brand">
      <img src="${logoDataUri}" alt="Tidal" />
      <div>
        <div class="brand-title">潮汐 Tidal · 官方门户</div>
        <div class="brand-domain">https://tidalfast.cfd/</div>
      </div>
    </div>
    <div>
      <h1>专业网络加速与 IEPL 跨境专线服务</h1>
      <p>让每一次网络连接，更稳定、更自然、更高效</p>
    </div>
    <div class="pills">
      <span class="pill">AnyTLS 现代加密</span>
      <span class="pill">灵活订阅与永久流量包</span>
      <span class="pill">多终端客户端支持</span>
    </div>
  </div>
</body>
</html>`;

const browser = await chromium.launch({ executablePath, headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html, { waitUntil: 'load' });
  await page.screenshot({ path: outPath, type: 'png' });
  console.log('Generated OG image:', outPath, fs.statSync(outPath).size, 'bytes');
} finally {
  await browser.close();
}
