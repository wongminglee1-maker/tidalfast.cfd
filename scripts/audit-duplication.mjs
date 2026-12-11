import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const cfdDist = path.join(root, 'dist');
const buzzDist = path.resolve(root, '..', 'tidalfast.buzz', 'dist');

function stripTags(html) {
  return html
    .replace(/<header[\s\S]*?<\/header>/gi, ' ')
    .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, '');
}

function getChineseOnly(str) {
  return (str.match(/[\u4e00-\u9fff]/g) || []).join('');
}

function ngrams(text, n = 8) {
  const set = new Set();
  for (let i = 0; i <= text.length - n; i++) {
    set.add(text.slice(i, i + n));
  }
  return set;
}

function jaccardAndContainment(aText, bText, n = 8) {
  const setA = ngrams(aText, n);
  const setB = ngrams(bText, n);
  if (setA.size === 0 || setB.size === 0) return { jaccard: 0, containment: 0 };
  let overlap = 0;
  for (const g of setA) {
    if (setB.has(g)) overlap++;
  }
  const union = setA.size + setB.size - overlap;
  return {
    jaccard: +(overlap / union * 100).toFixed(2),
    containment: +(overlap / setA.size * 100).toFixed(2)
  };
}

function loadHtmlPages(baseDir) {
  const pages = [];
  function walk(dir) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.html')) {
        const rel = '/' + path.relative(baseDir, full).replace(/\\/g, '/').replace(/index\.html$/, '');
        const text = getChineseOnly(stripTags(fs.readFileSync(full, 'utf8')));
        pages.push({ route: rel, text });
      }
    }
  }
  walk(baseDir);
  return pages;
}

const cfdPages = loadHtmlPages(cfdDist);
const buzzPages = loadHtmlPages(buzzDist);

console.log(`Loaded ${cfdPages.length} pages from tidalfast.cfd and ${buzzPages.length} pages from tidalfast.buzz.`);

const results = [];
let maxContainment = 0;

for (const cPage of cfdPages) {
  if (cPage.route === '/404.html') continue;
  let best = { buzzRoute: '-', jaccard: 0, containment: 0 };
  for (const bPage of buzzPages) {
    const score = jaccardAndContainment(cPage.text, bPage.text, 8);
    if (score.containment > best.containment) {
      best = { buzzRoute: bPage.route, ...score };
    }
  }
  if (best.containment > maxContainment) maxContainment = best.containment;
  results.push({
    cfdRoute: cPage.route,
    zhChars: cPage.text.length,
    closestBuzzRoute: best.buzzRoute,
    jaccardPct: best.jaccard,
    containmentPct: best.containment
  });
}

console.log('=== CROSS-DOMAIN DUPLICATION AUDIT (8-gram Chinese overlap vs tidalfast.buzz) ===');
console.table(results);
console.log(`Max 8-gram containment vs tidalfast.buzz: ${maxContainment}%`);
if (maxContainment > 25) {
  console.error('WARNING: High cross-domain overlap detected (>25%).');
  process.exit(1);
}
