import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:3099/', { waitUntil: 'networkidle', timeout: 30000 });
await page.waitForTimeout(2000);

// Check total page height and section positions
const info = await page.evaluate(() => {
  const sections = [...document.querySelectorAll('[data-section-id]')];
  return {
    bodyHeight: document.body.scrollHeight,
    sections: sections.map(s => ({
      id: s.dataset.sectionId,
      top: Math.round(s.getBoundingClientRect().top + window.scrollY),
      height: Math.round(s.getBoundingClientRect().height),
    })),
    hasLenis: !!document.querySelector('html.lenis'),
  };
});
console.log(JSON.stringify(info, null, 2));

await browser.close();
