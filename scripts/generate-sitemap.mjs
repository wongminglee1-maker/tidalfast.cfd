import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://tidalfast.cfd';
const root = process.cwd();
const distDir = path.join(root, 'dist');
const publicDir = path.join(root, 'public');
const TODAY = '2026-12-11';

function walkHtmlFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtmlFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

function fileToRoute(filePath) {
  const rel = path.relative(distDir, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) {
    return '/' + rel.slice(0, -'index.html'.length);
  }
  return '/' + rel;
}

function getPriority(route) {
  if (route === '/') return '1.0';
  if (route === '/pricing/' || route === '/network/' || route === '/guides/') return '0.9';
  if (route.startsWith('/guides/')) return '0.8';
  return '0.7';
}

const htmlFiles = walkHtmlFiles(distDir);
const indexableUrls = [];

for (const file of htmlFiles) {
  const route = fileToRoute(file);
  if (route === '/404.html') continue;
  const html = fs.readFileSync(file, 'utf8');
  if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html)) {
    continue;
  }
  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  const loc = canonicalMatch ? canonicalMatch[1] : `${SITE_URL}${route}`;
  indexableUrls.push({
    loc,
    route,
    lastmod: TODAY,
    priority: getPriority(route)
  });
}

indexableUrls.sort((a, b) => a.route.localeCompare(b.route));

const xmlLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
];

for (const item of indexableUrls) {
  xmlLines.push('  <url>');
  xmlLines.push(`    <loc>${item.loc}</loc>`);
  xmlLines.push(`    <lastmod>${item.lastmod}</lastmod>`);
  xmlLines.push(`    <priority>${item.priority}</priority>`);
  xmlLines.push('  </url>');
}

xmlLines.push('</urlset>');
const xml = xmlLines.join('\n') + '\n';

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf8');
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), xml, 'utf8');

console.log(`Generated sitemap.xml with ${indexableUrls.length} indexable URLs.`);
