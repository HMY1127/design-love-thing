import { chromium } from 'playwright';
import fs from 'fs';

const URL = 'https://pzpgctk7p1ea.site.creght.cn/';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(2000);
await page.evaluate(async () => { await new Promise(r => { let t=0; const i=setInterval(()=>{window.scrollBy(0,400);t+=400;if(t>=document.body.scrollHeight+1000){clearInterval(i);r();}},50);});});
await page.waitForTimeout(1500);

// Project slides: find the projects container and enumerate direct children with their images + names
const projects = await page.evaluate(() => {
  const root = document.querySelector('.opHIQRioTJY');
  const out = { rootChildren: root.children.length, slides: [] };
  // collect all imgs in projects with their nearest big text
  const imgs = [...root.querySelectorAll('img')].map(img => ({
    src: (img.currentSrc||img.src||'').split('/').pop().split('?')[0],
    w: img.naturalWidth, h: img.naturalHeight,
    rectTop: Math.round(img.getBoundingClientRect().top + window.scrollY),
    parent: img.parentElement?.className?.toString().slice(0,40)
  })).filter(i=>i.src);
  out.imgs = imgs;
  return out;
});
fs.writeFileSync('docs/research/projects-imgs.json', JSON.stringify(projects, null, 2));
console.log('projects images:', projects.imgs.length);
console.log(JSON.stringify(projects.imgs, null, 2));

// Header scroll behavior: capture header styles at scroll 0 vs 1500
const headerSel = '.opHIQRioTJI';
const at = async (y) => {
  await page.evaluate((y)=>window.scrollTo(0,y), y);
  await page.waitForTimeout(800);
  return page.evaluate((s)=>{
    const el=document.querySelector(s); if(!el) return null;
    const cs=getComputedStyle(el);
    return { position:cs.position, top:cs.top, bg:cs.backgroundColor, color:cs.color, mixBlend:cs.mixBlendMode, height:cs.height, zIndex:cs.zIndex, transform:cs.transform };
  }, headerSel);
};
const h0 = await at(0);
const h1 = await at(2000);
const h2 = await at(5000);
fs.writeFileSync('docs/research/header-states.json', JSON.stringify({h0,h1,h2}, null, 2));
console.log('HEADER @0', JSON.stringify(h0));
console.log('HEADER @2000', JSON.stringify(h1));
console.log('HEADER @5000(white)', JSON.stringify(h2));

await browser.close();
