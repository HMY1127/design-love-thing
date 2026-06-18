import fs from 'fs';
import path from 'path';

const OUT = 'public/images';
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync('public/seo', { recursive: true });

// [localName, baseUrl, widthParam(for webp photos) | 'raw' for svg/direct, destDir]
const items = [
  // hero
  ['hero-portrait.webp', 'https://fsu.creght.com/project/mTvjvpabzGW/mjJeQtajIAO__image.png', 1920, OUT],
  // logo wordmark (small)
  ['logo.webp', 'https://fsu.creght.com/project/mVnidfGADfS/lZLMxdMuGEY__logo_(1).png', 768, OUT],
  // project full-bleed backgrounds
  ['proj-spacelab.webp', 'https://fsu.creght.com/project/mSOJBnQxYSW/lZfXfAuuHWZ__futuristic_science_fiction_corridor.jpeg', 1920, OUT],
  ['proj-merry.webp', 'https://fsu.creght.com/project/mSOJBnQxYSW/lZfZcvBvWTp__serenity_in_soft_knit.jpeg', 1920, OUT],
  ['proj-bysir.webp', 'https://fsu.creght.com/project/mSOJBnQxYSW/lZfUqlChlUN__black_and_white_photo_of_professionals_working_indoors.jpeg', 1920, OUT],
  ['proj-emily.webp', 'https://fsu.creght.com/project/mSOJBnQxYSW/lZfYlfqGbOF__pexels_skylake_27574694.jpg', 1920, OUT],
  ['proj-yodezeal.webp', 'https://fsu.creght.com/project/mSOJBnQxYSW/lZfYRmMlgba__modern_desert_architecture.jpeg', 1920, OUT],
  // collage small images
  ['c-cosmetics.webp', 'https://fsu.creght.com/project/mSOJBnQxYSW/lZfXFshKWJr__natural_beauty_cosmetics_arrangement.jpeg', 768, OUT],
  ['c-spheres.webp', 'https://fsu.creght.com/project/mSOJBnQxYSW/lZfWSBSUtKX__minimalist_white_spheres_on_blue.jpeg', 768, OUT],
  ['c-staircase.webp', 'https://fsu.creght.com/project/mSOJBnQxYSW/lZfYIHVuApt__minimalist_spiral_staircase.jpeg', 768, OUT],
  ['c-winter.webp', 'https://fsu.creght.com/project/mSOJBnQxYSW/lZfXSaLAMFi__winter_street_scene.jpeg', 768, OUT],
  ['c-cosmetic2.webp', 'https://fsu.creght.com/project/mSOJBnQxYSW/lZfXUVzkdnJ__cosmetic_product_arrangement.jpeg', 768, OUT],
  ['c-portrait2.webp', 'https://fsu.creght.com/project/mSOJBnQxYSW/lZfXnMCdWVQ__image.png', 768, OUT],
  // CTA disc graphics
  ['disc-001.webp', 'https://fsu.creght.com/project/mTvjvpabzGW/mgIqrNMgkLH__001Group.png', 1024, OUT],
  ['disc-002.webp', 'https://fsu.creght.com/project/mTvjvpabzGW/mgIqtfZTZmY__002Group.png', 1024, OUT],
  ['disc-a.webp', 'https://fsu.creght.com/project/mTvjvpabzGW/mgIqtSHJXoV__image.png', 1024, OUT],
  ['disc-b.webp', 'https://fsu.creght.com/project/mTvjvpabzGW/mgIqwnSSIBv__image.png', 1024, OUT],
  ['disc-c.webp', 'https://fsu.creght.com/project/mTvjvpabzGW/mgIqzpLltrT__image.png', 1024, OUT],
  ['creght-mark.svg', 'https://fsu.creght.com/project/mTvjvpabzGW/lZVJyeaZxMn__creght_1.svg', 'raw', OUT],
  // footer portrait
  ['footer-portrait.webp', 'https://fsu.creght.com/project/mSOJBnQxYSW/lZhzGppGKWn__monochromatic_fashion_portrait.jpeg', 1024, OUT],
  // favicon
  ['icon.webp', 'https://fsb.huglight.cn/project/mTvjvpabzGW/maifdMEZVHu__icon_1.png', 768, 'public/seo'],
];

async function dl([name, base, w, dir]) {
  const url = w === 'raw' ? base : `${base}?w=${w}&fmt=webp`;
  try {
    const res = await fetch(url, { headers: { 'Referer': 'https://pzpgctk7p1ea.site.creght.cn/', 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) { console.log('FAIL', name, res.status); return; }
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(path.join(dir, name), buf);
    console.log('OK', name, (buf.length/1024).toFixed(0)+'KB');
  } catch (e) { console.log('ERR', name, e.message); }
}

// batch 4 at a time
for (let i=0;i<items.length;i+=4) {
  await Promise.all(items.slice(i,i+4).map(dl));
}
console.log('DOWNLOAD DONE');
