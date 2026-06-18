import { chromium } from 'playwright';
import path from 'path';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:3099/', { waitUntil: 'networkidle', timeout: 30000 });
await page.waitForTimeout(2000);
await page.evaluate(async () => { await new Promise(r => { let t=0; const i=setInterval(()=>{window.scrollBy(0,400);t+=400;if(t>=document.body.scrollHeight+1000){clearInterval(i);r();}},50);});});
await page.waitForTimeout(1000);

const audit = await page.evaluate(() => {
  const get = (sel, props) => {
    const el = document.querySelector(sel);
    if (!el) return { error: 'not found: ' + sel };
    const cs = getComputedStyle(el);
    const result = { text: (el.textContent||'').trim().slice(0,100) };
    (props||[]).forEach(p => { result[p] = cs[p]; });
    return result;
  };
  return {
    hero: get('[data-section-id="hero"]', ['backgroundColor','height','backgroundImage']),
    heroBg: get('[data-section-id="hero"] img', ['width','height','objectFit']),
    heroHeadline: get('[data-section-id="hero"] h1', ['fontSize','fontFamily','color','mixBlendMode']),
    whoWeare: get('[data-section-id="who-we-are"]', ['backgroundColor','minHeight']),
    whoText: get('[data-section-id="who-we-are"] .statement', ['fontSize','color']),
    features: get('[data-section-id="features"]', ['height','backgroundColor']),
    preview: get('[data-section-id="preview"]', ['backgroundColor','height']),
    projects: get('[data-section-id="projects"]', ['height','backgroundColor']),
    projectsPanel: get('[data-section-id="projects"] div', ['position','height']),
    services: get('[data-section-id="services"]', ['backgroundColor','minHeight']),
    cta: get('[data-section-id="cta"]', ['backgroundColor','minHeight']),
    ctaHeading: get('[data-section-id="cta"] h2', ['fontSize','color','fontFamily']),
    footer: get('[data-section-id="footer"]', ['backgroundColor']),
    footerWordmark: get('[data-section-id="footer"] h2', ['fontSize','fontFamily','color']),
  };
});
console.log(JSON.stringify(audit, null, 2));
await browser.close();
