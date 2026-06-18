import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const URL = 'https://pzpgctk7p1ea.site.creght.cn/';
const OUT_REF = 'docs/design-references';
const OUT_RES = 'docs/research';

const sections = [
  { name: '01-hero',     selector: '.opHIQRhLcCT', y: 0 },
  { name: '02-whoweare', selector: '.opHIQRgDumK', y: 1044 },
  { name: '03-features', selector: '.opHIQRhLcDi', y: 1794 },
  { name: '04-preview',  selector: '#preview',     y: 4494 },
  { name: '05-projects', selector: '.opHIQRioTJY', y: 7194 },
  { name: '06-services', selector: '.opHIQRhhluJ', y: 12594 },
  { name: '07-cta',      selector: '.opHIQRgDunb', y: 13583 },
  { name: '08-howwedo',  selector: '.opHIQRhhluT', y: 14483 },
  { name: '09-footer',   selector: '.opHIQRioTJE.v-opHIQRiSKRZ', y: 15383 },
];

const PROPS = [
  'fontSize','fontWeight','fontFamily','lineHeight','letterSpacing','color','textAlign',
  'textTransform','textDecoration','backgroundColor','background','backgroundImage','backgroundSize','backgroundPosition',
  'padding','paddingTop','paddingRight','paddingBottom','paddingLeft',
  'margin','marginTop','marginRight','marginBottom','marginLeft',
  'width','height','maxWidth','minWidth','maxHeight','minHeight',
  'display','flexDirection','flexWrap','justifyContent','alignItems','gap',
  'gridTemplateColumns','gridTemplateRows','gridColumn','gridRow',
  'borderRadius','border','borderTop','borderBottom','borderLeft','borderRight',
  'boxShadow','overflow','overflowX','overflowY',
  'position','top','right','bottom','left','zIndex',
  'opacity','transform','transition','cursor',
  'objectFit','objectPosition','mixBlendMode','filter','backdropFilter','WebkitTextStroke',
  'whiteSpace','textOverflow','WebkitLineClamp','writingMode'
];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
// inject extraction helper before any navigation
await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(2000);

// Pre-scroll the whole page once to trigger all reveal animations & lazy images, then return to top
await page.evaluate(async () => {
  await new Promise((resolve) => {
    let total = 0;
    const timer = setInterval(() => { window.scrollBy(0, 300); total += 300; if (total >= document.body.scrollHeight + 1000) { clearInterval(timer); resolve(); } }, 60);
  });
});
await page.waitForTimeout(2000);

await page.exposeFunction('__noop', () => {});

const extractFn = ({ selector, PROPS }) => {
  const el = document.querySelector(selector);
  if (!el) return { error: 'not found: ' + selector };
  const extractStyles = (element) => {
    const cs = getComputedStyle(element);
    const s = {};
    PROPS.forEach(p => { const v = cs[p]; if (v && v !== 'none' && v !== 'normal' && v !== 'auto' && v !== '0px' && v !== 'rgba(0, 0, 0, 0)' && v !== 'visible' && v !== '0s' && v !== '400' && v !== 'start') s[p] = v; });
    return s;
  };
  const walk = (element, depth) => {
    if (depth > 5) return null;
    const children = [...element.children];
    const onlyText = element.childNodes.length >= 1 && [...element.childNodes].every(n => n.nodeType === 3 || n.nodeType === 8) && element.textContent.trim();
    return {
      tag: element.tagName.toLowerCase(),
      classes: (element.className?.toString()||'').split(' ').slice(0,4).join(' '),
      dataName: element.getAttribute('data-name') || undefined,
      text: onlyText ? element.textContent.trim().slice(0, 300) : (element.children.length === 0 ? (element.textContent.trim().slice(0,300)||undefined) : undefined),
      href: element.tagName === 'A' ? element.getAttribute('href') : undefined,
      img: element.tagName === 'IMG' ? { src: element.currentSrc || element.src, alt: element.alt, w: element.naturalWidth, h: element.naturalHeight } : undefined,
      styles: extractStyles(element),
      childCount: children.length,
      children: children.slice(0, 30).map(c => walk(c, depth+1)).filter(Boolean)
    };
  };
  return walk(el, 0);
};

for (const sec of sections) {
  await page.evaluate((y) => window.scrollTo(0, y), sec.y);
  await page.waitForTimeout(1400);
  // screenshot viewport
  await page.screenshot({ path: path.join(OUT_REF, `sec-${sec.name}.png`) });
  // extract DOM
  const data = await page.evaluate(extractFn, { selector: sec.selector, PROPS }).catch(e => ({error: String(e)}));
  fs.writeFileSync(path.join(OUT_RES, `dom-${sec.name}.json`), JSON.stringify(data, null, 2));
  console.log('done', sec.name, data.error ? data.error : `(${data.childCount} children)`);
}

await browser.close();
console.log('SECTIONS DONE');
