// Checks every built page at phone, tablet, and desktop widths for sideways scrolling and broken images.
// Usage: node scripts/serve.mjs (in another shell), then: node scripts/responsive-audit.mjs
import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const dist = path.resolve('dist'); const base = process.env.BASE || 'http://localhost:4321';
async function pages(dir, rel = '/') {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.isDirectory()) out.push(...await pages(path.join(dir, e.name), rel + e.name + '/'));
    else if (e.name === 'index.html') out.push(rel);
  }
  return out;
}
const skip = /^\/(jma|JMA|ppa|PPA|commodore|commodore-2027|bni-leaders|c|podcast|newgameoldgame|book-online|copy-of-view-merch|individual-?join|business-?join|employer-?join|individualjoin|businessjoin|employerjoin)\/$/;
const list = (await pages(dist)).filter((p) => !skip.test(p));
const b = await chromium.launch(); let problems = 0;
for (const [w, label] of [[390, 'phone'], [820, 'tablet'], [1440, 'desktop']]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  for (const u of list) {
    const p = await ctx.newPage();
    await p.goto(base + u, { waitUntil: 'networkidle' });
    await p.evaluate(async () => { document.querySelectorAll('img').forEach((i) => (i.loading = 'eager')); for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 25)); } });
    const r = await p.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, broken: [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src.split('/').pop()) }));
    if (r.over > 0 || r.broken.length) { problems++; console.log(`${label} ${u}: overflow ${r.over}px, broken ${r.broken.join(', ') || 'none'}`); }
    await p.close();
  }
  await ctx.close();
}
await b.close();
console.log(problems ? `${problems} problem(s) across ${list.length} pages.` : `All ${list.length} pages pass at phone, tablet, and desktop widths.`);
process.exit(problems ? 1 : 0);
