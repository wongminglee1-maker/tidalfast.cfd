import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const SITE_ORIGIN = 'https://tidalfast.cfd';

const expectedRoutes = [
  '/',
  '/pricing/',
  '/network/',
  '/devices/',
  '/guides/',
  '/guides/established-airport/',
  '/guides/network-navigation/',
  '/guides/network-access/',
  '/guides/vpn-accelerator/',
  '/guides/network-accelerator/',
  '/guides/value-airport/',
  '/faq/',
  '/support/',
  '/about/',
  '/privacy/',
  '/terms/',
  '/404.html'
];

const forbiddenTerms = [
  '灵动',
  '永不断线',
  '100%稳定',
  '100% 可用',
  '绝对匿名',
  '绝对无延迟',
  '保证收录',
  '保证前三'
];

function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function routeToDistFile(route) {
  if (route === '/') return path.join(distDir, 'index.html');
  if (route.endsWith('.html')) return path.join(distDir, route.slice(1));
  return path.join(distDir, route.slice(1), 'index.html');
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function countChineseChars(str) {
  const matches = str.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

const errors = [];
const warnings = [];
const pageSummary = [];

// 1. Check required routes exist
for (const route of expectedRoutes) {
  const f = routeToDistFile(route);
  if (!fs.existsSync(f)) {
    errors.push(`Missing built HTML route: ${route} (${f})`);
  }
}

// 2. Check no internal markdown reports leaked into dist or public
for (const dirName of ['dist', 'public']) {
  const dir = path.join(root, dirName);
  for (const entry of fs.readdirSync(dir)) {
    if (entry.endsWith('.md')) {
      errors.push(`Internal markdown leaked into ${dirName}/: ${entry}`);
    }
  }
}

// 3. Check robots.txt, sitemap.xml, and IndexNow key
const robotsPath = path.join(distDir, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  errors.push('Missing dist/robots.txt');
} else {
  const robotsTxt = fs.readFileSync(robotsPath, 'utf8');
  if (!robotsTxt.includes('Sitemap: https://tidalfast.cfd/sitemap.xml')) {
    errors.push('robots.txt missing Sitemap directive');
  }
}

const sitemapPath = path.join(distDir, 'sitemap.xml');
let sitemapLocs = [];
if (!fs.existsSync(sitemapPath)) {
  errors.push('Missing dist/sitemap.xml');
} else {
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  sitemapLocs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (sitemapLocs.length !== 14) {
    errors.push(`Expected 14 indexable URLs in sitemap.xml, found ${sitemapLocs.length}`);
  }
  for (const bad of ['/privacy/', '/terms/', '/404.html']) {
    if (sitemapLocs.includes(`${SITE_ORIGIN}${bad}`)) {
      errors.push(`noindex/error URL leaked into sitemap.xml: ${bad}`);
    }
  }
}

// 4. Inspect each HTML file
const seenTitles = new Map();
const seenDescs = new Map();

for (const file of walkHtml(distDir)) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const route = rel === 'index.html' ? '/' : rel.endsWith('/index.html') ? '/' + rel.slice(0, -10) : '/' + rel;
  const html = fs.readFileSync(file, 'utf8');

  if (!/<html[^>]+lang="zh-CN"/i.test(html)) errors.push(`${route}: missing lang="zh-CN"`);
  if (!/<meta[^>]+charset="UTF-8"/i.test(html)) errors.push(`${route}: missing UTF-8 charset`);
  if (!/<meta[^>]+name="viewport"/i.test(html)) errors.push(`${route}: missing viewport meta`);

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);

  const title = titleMatch ? titleMatch[1].trim() : '';
  const desc = descMatch ? descMatch[1].trim() : '';
  if (!title) errors.push(`${route}: empty <title>`);
  if (!desc) errors.push(`${route}: empty meta description`);
  if (!canonMatch) errors.push(`${route}: missing canonical link`);

  if (seenTitles.has(title)) errors.push(`Duplicate title between ${route} and ${seenTitles.get(title)}`);
  else seenTitles.set(title, route);

  if (seenDescs.has(desc)) errors.push(`Duplicate meta description between ${route} and ${seenDescs.get(desc)}`);
  else seenDescs.set(desc, route);

  // H1 check
  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1Matches.length !== 1) {
    errors.push(`${route}: expected exactly 1 <h1>, found ${h1Matches.length}`);
  }

  // Visible text factuality check
  const bodyMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const mainHtml = bodyMatch ? bodyMatch[1] : html;
  const visibleText = stripTags(mainHtml);

  for (const term of forbiddenTerms) {
    if (visibleText.includes(term)) {
      errors.push(`${route}: forbidden term found in visible text: "${term}"`);
    }
  }

  // Ensure SS protocol is never claimed as supported
  if (/支持\s*SS\s*协议|SS\s*加密/i.test(visibleText)) {
    errors.push(`${route}: unsupported SS protocol claim detected`);
  }

  // JSON-LD check
  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  const ldTypes = [];
  for (const b of ldBlocks) {
    try {
      const parsed = JSON.parse(b[1]);
      ldTypes.push(parsed['@type']);
      const raw = JSON.stringify(parsed);
      if (raw.includes('AggregateRating') || raw.includes('"Review"') || raw.includes('foundingDate')) {
        errors.push(`${route}: unverified schema property/type in JSON-LD`);
      }
    } catch (e) {
      errors.push(`${route}: invalid JSON-LD block (${e.message})`);
    }
  }

  // Internal link & image checks
  const hrefs = [...html.matchAll(/href="([^"]+)"/gi)].map((m) => m[1]);
  for (const href of hrefs) {
    if (href.startsWith('/') && !href.startsWith('//')) {
      const cleanPath = href.split('#')[0].split('?')[0];
      if (!cleanPath) continue;
      if (/\.(png|webp|svg|css|js|ico|xml|txt)$/i.test(cleanPath)) {
        if (!fs.existsSync(path.join(distDir, cleanPath.slice(1)))) {
          errors.push(`${route}: broken asset link ${href}`);
        }
      } else {
        const targetFile = routeToDistFile(cleanPath);
        if (!fs.existsSync(targetFile)) {
          errors.push(`${route}: broken internal page link ${href}`);
        }
      }
    }
  }

  const imgs = [...html.matchAll(/<img\s+([^>]+)>/gi)];
  for (const im of imgs) {
    const attrs = im[1];
    const srcM = attrs.match(/src="([^"]+)"/i);
    if (srcM && srcM[1].startsWith('/')) {
      const assetPath = path.join(distDir, srcM[1].slice(1));
      if (!fs.existsSync(assetPath)) errors.push(`${route}: missing image file ${srcM[1]}`);
    }
    if (!/width="/i.test(attrs) || !/height="/i.test(attrs)) {
      errors.push(`${route}: image missing width/height attributes (${srcM ? srcM[1] : 'unknown'})`);
    }
    if (!/alt="/i.test(attrs)) {
      errors.push(`${route}: image missing alt attribute`);
    }
  }

  // Article Chinese character length check
  let articleZhChars = null;
  if (route.startsWith('/guides/') && route !== '/guides/') {
    const articleMatch = html.match(/<article class="article-main">([\s\S]*?)<\/article>/i);
    const articleText = articleMatch ? stripTags(articleMatch[1]) : visibleText;
    articleZhChars = countChineseChars(articleText);
    if (articleZhChars < 1300) {
      warnings.push(`${route}: article Chinese char count is ${articleZhChars} (below 1300)`);
    }
  }

  pageSummary.push({
    route,
    titleLen: title.length,
    descLen: desc.length,
    h1Count: h1Matches.length,
    ldTypes,
    articleZhChars
  });
}

console.log('=== STATIC AUDIT SUMMARY ===');
console.table(pageSummary);
if (warnings.length) {
  console.log('Warnings:', warnings);
}
if (errors.length) {
  console.error('ERRORS FOUND:');
  for (const err of errors) console.error(' -', err);
  process.exit(1);
}
console.log(`ALL STATIC AUDITS PASSED across ${pageSummary.length} HTML routes.`);
