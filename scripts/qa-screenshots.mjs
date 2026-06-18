import { chromium } from 'playwright';
import path from 'path';
import fs from 'fs';

const CLONE = 'http://localhost:3099/';
const OUT = 'docs/design-references';

const shots = [
  { name: 'qa-01-hero',     y: 0 },
  { name: 'qa-02-whoweare', y: 950 },
  { name: 'qa-03-features', y: 2700 },
  { name: 'qa-04-preview',  y: 5400 },
  { name: 'qa-05-projects', y: 9000 },
  { name: 'qa-06-services', y: 11750 },
  { name: 'qa-07-cta',      y: 12750 },
  { name: 'qa-08-howwedo',  y: 13800 },
  { name: 'qa-09-footer',   y: 14700 },
];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto(CLONE, { waitUntil: 'networkidle', timeout: 30000 });
await page.waitForTimeout(1500);
await page.evaluate(async () => { await new Promise(r => { let t=0; const i=setInterval(()=>{window.scrollBy(0,400);t+=400;if(t>=document.body.scrollHeight+1000){clearInterval(i);r();}},50);});});
await page.waitForTimeout(1000);

for (const s of shots) {
  await page.evaluate((y) => window.scrollTo(0, y), s.y);
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(OUT, `${s.name}.png`) });
  const size = fs.statSync(path.join(OUT, `${s.name}.png`)).size;
  console.log('shot', s.name, 'y=' + s.y, size + 'B');
}
await browser.close();
console.log('QA2 DONE');
