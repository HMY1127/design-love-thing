import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const URL = 'https://pzpgctk7p1ea.site.creght.cn/';
const OUT_REF = 'docs/design-references';
const OUT_RES = 'docs/research';

fs.mkdirSync(OUT_REF, { recursive: true });
fs.mkdirSync(OUT_RES, { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(2500);

// Scroll through to trigger lazy loading
await page.evaluate(async () => {
  await new Promise((resolve) => {
    let total = 0;
    const step = 400;
    const timer = setInterval(() => {
      window.scrollBy(0, step);
      total += step;
      if (total >= document.body.scrollHeight + 1000) { clearInterval(timer); resolve(); }
    }, 100);
  });
});
await page.waitForTimeout(1500);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(1000);

// Full page screenshot desktop
await page.screenshot({ path: path.join(OUT_REF, 'desktop-full.png'), fullPage: true });
console.log('saved desktop-full.png');

// Global extraction
const globalData = await page.evaluate(() => {
  const uniq = (arr) => [...new Set(arr)];
  const els = [...document.querySelectorAll('*')];

  const fonts = uniq(els.slice(0, 400).map(el => getComputedStyle(el).fontFamily));

  // Color frequency
  const colorCount = {};
  const bgCount = {};
  els.forEach(el => {
    const cs = getComputedStyle(el);
    const c = cs.color; const bg = cs.backgroundColor;
    if (c && c !== 'rgba(0, 0, 0, 0)') colorCount[c] = (colorCount[c]||0)+1;
    if (bg && bg !== 'rgba(0, 0, 0, 0)') bgCount[bg] = (bgCount[bg]||0)+1;
  });
  const top = (obj) => Object.entries(obj).sort((a,b)=>b[1]-a[1]).slice(0,25);

  const favicons = [...document.querySelectorAll('link[rel*="icon"], link[rel*="apple-touch"], link[rel="manifest"]')].map(l => ({ rel: l.rel, href: l.href, sizes: l.sizes?.toString(), type: l.type }));
  const ogMeta = [...document.querySelectorAll('meta[property^="og:"], meta[name^="twitter:"], meta[name="description"]')].map(m => ({ key: m.getAttribute('property')||m.getAttribute('name'), content: m.content }));
  const fontLinks = [...document.querySelectorAll('link[href*="font"], link[rel="preload"][as="font"], style')].slice(0,5).map(l => l.href || (l.textContent||'').slice(0,200));

  const bodyCS = getComputedStyle(document.body);
  const htmlCS = getComputedStyle(document.documentElement);

  return {
    title: document.title,
    lang: document.documentElement.lang,
    fonts,
    topColors: top(colorCount),
    topBgColors: top(bgCount),
    favicons,
    ogMeta,
    fontLinks,
    bodyFont: bodyCS.fontFamily,
    bodyBg: bodyCS.backgroundColor,
    bodyColor: bodyCS.color,
    htmlScrollBehavior: htmlCS.scrollBehavior,
    bodyScrollBehavior: bodyCS.scrollBehavior,
    scrollHeight: document.body.scrollHeight,
    hasLenis: !!document.querySelector('.lenis, [data-lenis], html.lenis'),
    htmlClasses: document.documentElement.className,
    bodyClasses: document.body.className,
  };
});
fs.writeFileSync(path.join(OUT_RES, 'global-data.json'), JSON.stringify(globalData, null, 2));
console.log('saved global-data.json');
console.log('FONTS:', globalData.fonts);
console.log('hasLenis:', globalData.hasLenis, 'scrollBehavior:', globalData.htmlScrollBehavior);

// Asset enumeration
const assets = await page.evaluate(() => {
  return {
    images: [...document.querySelectorAll('img')].map(img => ({
      src: img.src || img.currentSrc,
      srcset: img.srcset,
      alt: img.alt,
      width: img.naturalWidth,
      height: img.naturalHeight,
      parentClasses: img.parentElement?.className?.toString(),
      position: getComputedStyle(img).position,
      zIndex: getComputedStyle(img).zIndex
    })),
    videos: [...document.querySelectorAll('video')].map(v => ({
      src: v.src || v.querySelector('source')?.src,
      poster: v.poster, autoplay: v.autoplay, loop: v.loop, muted: v.muted
    })),
    backgroundImages: [...document.querySelectorAll('*')].filter(el => {
      const bg = getComputedStyle(el).backgroundImage;
      return bg && bg !== 'none' && bg.includes('url');
    }).map(el => ({
      url: getComputedStyle(el).backgroundImage,
      element: el.tagName + '.' + (el.className?.toString().split(' ')[0]||'')
    })),
    svgCount: document.querySelectorAll('svg').length,
  };
});
fs.writeFileSync(path.join(OUT_RES, 'assets.json'), JSON.stringify(assets, null, 2));
console.log('saved assets.json — images:', assets.images.length, 'videos:', assets.videos.length, 'bgImages:', assets.backgroundImages.length, 'svgs:', assets.svgCount);

// Page topology - top-level sections
const topology = await page.evaluate(() => {
  const main = document.querySelector('main') || document.body;
  const walk = (el, depth) => {
    if (depth > 2) return null;
    return {
      tag: el.tagName.toLowerCase(),
      id: el.id || null,
      classes: el.className?.toString().slice(0, 120),
      rectTop: Math.round(el.getBoundingClientRect().top + window.scrollY),
      height: Math.round(el.getBoundingClientRect().height),
      position: getComputedStyle(el).position,
      zIndex: getComputedStyle(el).zIndex,
      childCount: el.children.length,
      textPreview: (el.textContent||'').trim().replace(/\s+/g,' ').slice(0, 80),
      children: depth < 2 ? [...el.children].map(c => walk(c, depth+1)).filter(Boolean) : []
    };
  };
  // Capture body direct structure
  return {
    bodyChildren: [...document.body.children].map(c => walk(c, 0)).filter(Boolean)
  };
});
fs.writeFileSync(path.join(OUT_RES, 'topology-raw.json'), JSON.stringify(topology, null, 2));
console.log('saved topology-raw.json');

// Full HTML dump for reference
const html = await page.content();
fs.writeFileSync(path.join(OUT_RES, 'page.html'), html);
console.log('saved page.html', html.length, 'bytes');

// Mobile screenshot
await page.setViewportSize({ width: 390, height: 844 });
await page.waitForTimeout(1500);
await page.evaluate(async () => {
  await new Promise((resolve) => {
    let total = 0;
    const timer = setInterval(() => { window.scrollBy(0, 400); total += 400; if (total >= document.body.scrollHeight + 1000) { clearInterval(timer); resolve(); } }, 80);
  });
});
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(1000);
await page.screenshot({ path: path.join(OUT_REF, 'mobile-full.png'), fullPage: true });
console.log('saved mobile-full.png');

await browser.close();
console.log('RECON DONE');
