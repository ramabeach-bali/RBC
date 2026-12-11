// Tes tracking ramabeachhotel.com: klik Book Now, Check Availability dan telepon, lalu catat konversi Google Ads / event GA4 / Meta yang terkirim.
// Jalankan: node tests/tracking-test.js  (butuh Playwright + Chromium)
// Usage: node runtest.js [label]  — tests Book Now / Check Availability / phone clicks on live site
const { chromium } = require('playwright');
const LABELS = { '66SXCNSqiZ0aEKuI_eco': 'BOOKING conv', 'OK4DCPmrl4QaEKuI_eco': 'CALL conv', 'zbwuCMqQkYQaEKuI_eco': 'SPECIAL-OFFERS pageview conv' };
function classify(u) {
  if (/googleadservices\.com\/pagead\/conversion|google\.com\/pagead\/1p-conversion|googleads\.g\.doubleclick\.net\/pagead\/viewthroughconversion|google\.com\/ccm\/collect/.test(u)) {
    const lab = Object.keys(LABELS).find(l => u.includes(l));
    return lab ? 'GADS ' + LABELS[lab] : null; // remarketing hits without our labels ignored
  }
  if (/google-analytics\.com\/g\/collect/.test(u)) {
    const tid = (u.match(/tid=(G-[A-Z0-9]+)/) || [])[1], en = (u.match(/[?&]en=([^&]+)/) || [])[1];
    return en && !['page_view', 'scroll', 'user_engagement'].includes(en) ? `GA4 ${tid} ${decodeURIComponent(en)}` : null;
  }
  if (/facebook\.com\/tr/.test(u)) { const ev = (u.match(/[?&]ev=([^&]+)/) || [])[1]; return ev && ev !== 'PageView' ? 'META ' + ev : null; }
  return null;
}
async function scenario(browser, name, mobile, act) {
  const ctx = await browser.newContext(mobile ? { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 } });
  await ctx.route(/swiftbook\.io/, r => r.fulfill({ status: 200, contentType: 'text/html', body: '<html>stub</html>' }));
  const hits = [];
  ctx.on('request', r => { const c = classify(r.url()); if (c) hits.push(c); });
  const p = await ctx.newPage();
  await p.goto('https://ramabeachhotel.com/', { waitUntil: 'load' });
  await p.waitForTimeout(4000);
  hits.length = 0;
  let note = '';
  try { note = await act(p, ctx) || ''; } catch (e) { note = 'ERR ' + e.message.split('\n')[0]; }
  await p.waitForTimeout(4000);
  console.log(`${name.padEnd(42)} → ${hits.length ? [...new Set(hits)].join(', ') : 'TIDAK ADA konversi/event'} ${note}`);
  await ctx.close();
}
const clickLink = (sel) => async (p) => { const l = p.locator(sel).first(); await l.scrollIntoViewIfNeeded(); await l.click({ modifiers: [], timeout: 8000 }); };
(async () => {
  const b = await chromium.launch();
  await scenario(b, 'Desktop: header BOOK NOW', false, clickLink('header a[href*="swiftbook"], a[href*="swiftbook"]:has-text("Book Now")'));
  await scenario(b, 'Desktop: Check Availability (form tanggal)', false, async p => { await p.getByRole('button', { name: /check availability/i }).first().click(); });
  await scenario(b, 'Desktop: Book Now di section offers', false, clickLink('main a[href*="swiftbook"]:visible'));
  await scenario(b, 'Mobile: Book Now pertama', true, clickLink('a[href*="swiftbook"]:visible'));
  await scenario(b, 'Desktop: telepon +62 361 751557', false, clickLink('a[href="tel:+62361751557"]'));
  await scenario(b, 'Desktop: telepon +62 852-3837-7785', false, clickLink('a[href="tel:+6285238377785"]'));
  await b.close();
})();
