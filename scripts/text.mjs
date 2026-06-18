import { chromium } from 'playwright';
import fs from 'fs';

const URL = 'https://pzpgctk7p1ea.site.creght.cn/';
const sel = {
  '01-hero': '.opHIQRhLcCT',
  '02-whoweare': '.opHIQRgDumK',
  '03-features': '.opHIQRhLcDi',
  '04-preview': '#preview',
  '05-projects': '.opHIQRioTJY',
  '06-services': '.opHIQRhhluJ',
  '07-cta': '.opHIQRgDunb',
  '08-howwedo': '.opHIQRhhluT',
  '09-footer': '.opHIQRioTJE.v-opHIQRiSKRZ',
  'header': '.opHIQRioTJI',
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(2000);
await page.evaluate(async () => { await new Promise(r => { let t=0; const i=setInterval(()=>{window.scrollBy(0,400);t+=400;if(t>=document.body.scrollHeight+1000){clearInterval(i);r();}},50);});});
await page.waitForTimeout(1500);

let out = '';
for (const [name, s] of Object.entries(sel)) {
  const txt = await page.evaluate((s) => {
    const el = document.querySelector(s);
    return el ? el.innerText : '(NOT FOUND)';
  }, s);
  out += `\n===== ${name} (${s}) =====\n${txt}\n`;
}
fs.writeFileSync('docs/research/section-text.txt', out);
console.log(out);
await browser.close();
