import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const args = process.argv.slice(2);
const isDryRun = args.includes('--dry-run');

function loadEnvKey() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim();
  for (const file of ['.env', '.env.example']) {
    const p = path.join(root, file);
    if (fs.existsSync(p)) {
      const content = fs.readFileSync(p, 'utf8');
      const m = content.match(/^INDEXNOW_KEY=([a-f0-9A-F]{32})/m);
      if (m) return m[1];
    }
  }
  return '';
}

const key = loadEnvKey();
if (!key) {
  console.error('Missing 32-char INDEXNOW_KEY in environment or .env/.env.example');
  process.exit(1);
}

const keyFileDist = path.join(distDir, `${key}.txt`);
if (!fs.existsSync(keyFileDist)) {
  console.error(`Missing IndexNow key verification file in dist/: ${keyFileDist}`);
  process.exit(1);
}
const keyFileText = fs.readFileSync(keyFileDist, 'utf8').trim();
if (keyFileText !== key) {
  console.error(`IndexNow key file content mismatch: expected ${key}, got ${keyFileText}`);
  process.exit(1);
}

const sitemapPath = path.join(distDir, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  console.error('dist/sitemap.xml not found. Run npm run build first.');
  process.exit(1);
}

const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
const urlList = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const payload = {
  host: 'tidalfast.cfd',
  key,
  keyLocation: `https://tidalfast.cfd/${key}.txt`,
  urlList
};

if (isDryRun) {
  console.log('IndexNow Dry-Run Verification Passed:');
  console.log(`- Key file verified: dist/${key}.txt`);
  console.log(`- URLs queued (${urlList.length}):`);
  for (const u of urlList) console.log(`  * ${u}`);
  process.exit(0);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
});

console.log(`IndexNow response HTTP ${res.status} ${res.statusText}`);
if (!res.ok) {
  const body = await res.text();
  console.error(body);
  process.exit(1);
}
