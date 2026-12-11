import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright-core';
import lighthouse from 'lighthouse';

const root = process.cwd();
const distDir = path.join(root, 'dist');

const chromeCandidates = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
];
const executablePath = chromeCandidates.find((p) => fs.existsSync(p));
if (!executablePath) throw new Error('Chrome/Edge executable not found.');

const mimeMap = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

function createDistServer() {
  return http.createServer((req, res) => {
    const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
    let target = path.join(distDir, reqPath === '/' ? 'index.html' : reqPath);
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
      target = path.join(target, 'index.html');
    } else if (!fs.existsSync(target) && fs.existsSync(target + '/index.html')) {
      target = target + '/index.html';
    }
    if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) {
      const notFoundPage = path.join(distDir, '404.html');
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(fs.existsSync(notFoundPage) ? fs.readFileSync(notFoundPage) : '404 Not Found');
      return;
    }
    const ext = path.extname(target).toLowerCase();
    res.writeHead(200, { 'Content-Type': mimeMap[ext] || 'application/octet-stream' });
    fs.createReadStream(target).pipe(res);
  });
}

const server = createDistServer();
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const baseUrl = `http://127.0.0.1:${port}`;
console.log(`Serving dist/ on ${baseUrl}`);

const viewports = [320, 360, 375, 390, 414, 430, 768, 1024, 1440];
const mobileResults = [];
let browser;

try {
  // Check HTTP 404 status on nonexistent route
  const res404 = await fetch(`${baseUrl}/non-existent-test-page/`);
  if (res404.status !== 404) {
    throw new Error(`Expected HTTP 404 for unknown route, got ${res404.status}`);
  }
  console.log('Verified real HTTP 404 status on unknown route.');

  browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu']
  });

  // 1. Test all 9 viewports on Homepage + Article
  for (const width of viewports) {
    const context = await browser.newContext({ viewport: { width, height: 844 } });
    const page = await context.newPage();
    await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });

    const metrics = await page.evaluate(() => {
      const doc = document.documentElement;
      const overflowPx = doc.scrollWidth - doc.clientWidth;
      const logo = document.querySelector('.brand-logo');
      const logoRect = logo ? logo.getBoundingClientRect() : null;
      const h1 = document.querySelector('h1');
      const h1Rect = h1 ? h1.getBoundingClientRect() : null;
      const sub = document.querySelector('.hero-subtitle');
      const subRect = sub ? sub.getBoundingClientRect() : null;
      const h1OverlapSub = Boolean(h1Rect && subRect && h1Rect.bottom > subRect.top + 2);

      const cards = [...document.querySelectorAll('.pricing-card')];
      const maxCardRight = Math.max(0, ...cards.map((c) => c.getBoundingClientRect().right));
      const cardOverflow = maxCardRight > window.innerWidth + 1;

      const btns = [...document.querySelectorAll('.btn, .mobile-menu-toggle, .billing-tab, .faq-summary')];
      const smallTargets = btns.filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && r.height < 43;
      }).length;

      return {
        overflowPx,
        logoVisible: Boolean(logoRect && logoRect.width >= 24 && logoRect.height >= 24),
        h1Visible: Boolean(h1Rect && h1Rect.width > 0 && h1Rect.height > 0),
        h1OverlapSub,
        cardOverflow,
        smallTargets
      };
    });

    // Test mobile drawer toggle when <= 1020px
    let drawerWorked = true;
    if (width <= 1020) {
      await page.click('#mobile-menu-toggle');
      drawerWorked = await page.evaluate(() => {
        const d = document.getElementById('mobile-nav-drawer');
        return Boolean(d && d.classList.contains('is-open'));
      });
      await page.click('#mobile-menu-toggle');
    }

    // Test FAQ toggle
    const faqToggled = await page.evaluate(() => {
      const details = document.querySelectorAll('.faq-item');
      if (details.length < 2) return false;
      const second = details[1];
      const summary = second.querySelector('summary');
      summary.click();
      return second.hasAttribute('open');
    });

    // Test billing cycle switch
    await page.click('[data-cycle-btn="monthly"]');
    const monthlyText = await page.textContent('#subscription-cards [data-plan-id="air"] [data-price-monthly]');

    mobileResults.push({
      width,
      overflowPx: metrics.overflowPx,
      logoOk: metrics.logoVisible,
      h1Ok: metrics.h1Visible && !metrics.h1OverlapSub,
      cardOk: !metrics.cardOverflow,
      smallTargets: metrics.smallTargets,
      drawerWorked,
      faqToggled,
      monthlyToggleOk: Boolean(monthlyText && monthlyText.includes('25.00'))
    });

    await context.close();
  }

  // 2. Test JS-disabled readability
  const noJsCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const noJsPage = await noJsCtx.newPage();
  await noJsPage.goto(`${baseUrl}/`, { waitUntil: 'domcontentloaded' });
  const noJsCheck = await noJsPage.evaluate(() => {
    const text = document.body.innerText || '';
    return {
      hasH1: text.includes('潮汐 Tidal 官网 — 专业网络加速服务'),
      hasPricingTable: text.includes('118.80') && text.includes('199.90') && text.includes('299.90'),
      hasFaqText: text.includes('潮汐 Tidal 是什么'),
      hasGuides: text.includes('老牌机场选择指南')
    };
  });
  await noJsCtx.close();
  await browser.close();
  browser = null;

  console.log('=== RESPONSIVE 9-VIEWPORT AUDIT ===');
  console.table(mobileResults);
  console.log('JS-Disabled Readability:', noJsCheck);

  const failedMobile = mobileResults.filter(
    (r) => r.overflowPx > 0 || !r.logoOk || !r.h1Ok || !r.cardOk || r.smallTargets > 0 || !r.drawerWorked || !r.faqToggled || !r.monthlyToggleOk
  );
  if (failedMobile.length > 0 || !noJsCheck.hasH1 || !noJsCheck.hasPricingTable || !noJsCheck.hasFaqText) {
    throw new Error('Mobile or JS-disabled check failed!');
  }

  // 3. Run Lighthouse Mobile & Desktop via Playwright/Chrome remote debugging
  const lhBrowser = await chromium.launch({
    executablePath,
    headless: true,
    args: ['--remote-debugging-port=9222', '--no-sandbox', '--disable-gpu']
  });

  const lhReports = [];
  const targets = [
    { label: 'Home (Mobile)', url: `${baseUrl}/`, formFactor: 'mobile' },
    { label: 'Home (Desktop)', url: `${baseUrl}/`, formFactor: 'desktop' },
    { label: 'Article 01 (Mobile)', url: `${baseUrl}/guides/established-airport/`, formFactor: 'mobile' }
  ];

  for (const t of targets) {
    const flags = {
      port: 9222,
      output: 'json',
      logLevel: 'error',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      formFactor: t.formFactor,
      screenEmulation:
        t.formFactor === 'desktop'
          ? { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }
          : { mobile: true, width: 390, height: 844, deviceScaleFactor: 2, disabled: false }
    };
    const runnerResult = await lighthouse(t.url, flags);
    const lhr = runnerResult.lhr;
    lhReports.push({
      target: t.label,
      perf: Math.round((lhr.categories.performance.score || 0) * 100),
      a11y: Math.round((lhr.categories.accessibility.score || 0) * 100),
      bestPractices: Math.round((lhr.categories['best-practices'].score || 0) * 100),
      seo: Math.round((lhr.categories.seo.score || 0) * 100),
      lcpMs: Math.round(lhr.audits['largest-contentful-paint']?.numericValue || 0),
      cls: +(lhr.audits['cumulative-layout-shift']?.numericValue || 0).toFixed(3),
      tbtMs: Math.round(lhr.audits['total-blocking-time']?.numericValue || 0)
    });
  }

  await lhBrowser.close();
  console.log('=== LIGHTHOUSE LAB AUDIT ===');
  console.table(lhReports);

  for (const r of lhReports) {
    if (r.seo < 100 || r.perf < 90 || r.a11y < 95 || r.bestPractices < 95 || r.lcpMs > 2500 || r.cls > 0.1) {
      console.warn('Lighthouse target warning for', r.target, r);
    }
  }
} finally {
  if (browser) await browser.close();
  server.close();
}
