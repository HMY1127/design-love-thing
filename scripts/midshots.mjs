import { chromium } from 'playwright';
import path from 'path';

const URL = 'https://pzpgctk7p1ea.site.creght.cn/';
const OUT_REF = 'docs/design-references';

// mid-scroll captures for tall animated sections
const shots = [
  // features section 1794..4494
  { name: 'feat-a', y: 2100 }, { name: 'feat-b', y: 2700 }, { name: 'feat-c', y: 3300 }, { name: 'feat-d', y: 3900 },
  // preview 4494..7194
  { name: 'prev-a', y: 4900 }, { name: 'prev-b', y: 5500 }, { name: 'prev-c', y: 6100 }, { name: 'prev-d', y: 6700 },
  // projects 7194..12594
  { name: 'proj-a', y: 7600 }, { name: 'proj-b', y: 8600 }, { name: 'proj-c', y: 9600 }, { name: 'proj-d', y: 10600 }, { name: 'proj-e', y: 11600 }, { name: 'proj-f', y: 12200 },
];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(2000);
// pre-scroll to trigger lazy load
await page.evaluate(async () => { await new Promise(r => { let t=0; const i=setInterval(()=>{window.scrollBy(0,300);t+=300;if(t>=document.body.scrollHeight+1000){clearInterval(i);r();}},50);});});
await page.waitForTimeout(1500);

for (const s of shots) {
  await page.evaluate((y) => window.scrollTo(0, y), s.y);
  await page.waitForTimeout(1100);
  await page.screenshot({ path: path.join(OUT_REF, `mid-${s.name}.png`) });
  console.log('shot', s.name, s.y);
}
await browser.close();
console.log('MID DONE');
