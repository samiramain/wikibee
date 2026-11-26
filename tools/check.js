// WikiBee site check. Usage: node tools/check.js
// Loads index.html in headless Chromium (Playwright) and checks every page:
// renders with a title, no script errors, no broken internal links, no missing
// images or video, no sideways scrolling at phone width, no stray full-screen
// layers, and that the downtime/live status switch shows the right text.
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.(googleapis|gstatic)|net::ERR/.test(m.text())) errors.push(m.text()); });
  await page.goto('file://' + path.join(ROOT, 'index.html'));
  await page.waitForTimeout(400);

  const ids = await page.evaluate(() => HB.pages.map(x => x.id));
  const res = { pages: ids.length, failedScripts: await page.evaluate(() => HB.failed), noTitle: [], fullScreenLayers: [], overflow390: [] };

  res.brokenLinks = await page.evaluate(() => {
    const known = new Set(HB.pages.map(x => x.id)), bad = [];
    HB.pages.forEach(pg => {
      const t = document.createElement('template'); t.innerHTML = pg.body || '';
      t.content.querySelectorAll('a[href^="#"]').forEach(a => { const h = a.getAttribute('href').slice(1); if (h && !known.has(h)) bad.push(pg.id + ' -> #' + h); });
    });
    return bad;
  });
  const files = await page.evaluate(() => { const s = new Set(); HB.pages.forEach(pg => (pg.body || '').replace(/(?:src|poster)="([^"]+)"/g, (m, u) => s.add(u))); return Array.from(s); });
  res.missingFiles = files.filter(u => !/^https?:/.test(u) && !fs.existsSync(path.join(ROOT, u)));

  for (const id of ids) {
    await page.evaluate(i => { location.hash = i; }, id);
    await page.waitForTimeout(30);
    if (!(await page.evaluate(() => !!(document.querySelector('#doc h1') || {}).textContent))) res.noTitle.push(id);
    const layers = await page.evaluate(() => {
      const found = [];
      document.querySelectorAll('body *').forEach(el => {
        const cs = getComputedStyle(el);
        if (cs.position !== 'fixed' || cs.display === 'none' || cs.visibility === 'hidden') return;
        const r = el.getBoundingClientRect();
        if (r.width >= innerWidth * 0.9 && r.height >= innerHeight * 0.9) found.push(el.className || el.tagName);
      });
      return found;
    });
    if (layers.length) res.fullScreenLayers.push(id + ': ' + layers.join(', '));
  }

  await page.setViewportSize({ width: 390, height: 844 });
  for (const id of ids) {
    await page.evaluate(i => { location.hash = i; }, id);
    await page.waitForTimeout(25);
    const o = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (o > 1) res.overflow390.push(id + ' +' + o + 'px');
  }

  res.status = await page.evaluate(() => HB.status && HB.status.sxs);
  const both = {};
  for (const mode of ['downtime', 'live']) {
    await page.evaluate(m => { HB.status.sxs = m; location.hash = 'home'; }, mode);
    await page.waitForTimeout(60);
    await page.evaluate(() => { location.hash = 'status'; });
    await page.waitForTimeout(80);
    both[mode] = await page.evaluate(m => ({
      shown: !!document.querySelector('#doc [data-when="' + m + '"]:not([hidden])'),
      otherHidden: !document.querySelector('#doc [data-when="' + (m === 'live' ? 'downtime' : 'live') + '"]:not([hidden])')
    }), mode);
  }
  res.statusSwitch = both;
  const switchOk = both.downtime.shown && both.downtime.otherHidden && both.live.shown && both.live.otherHidden;
  res.errors = errors;

  const ok = !res.failedScripts.length && !res.noTitle.length && !res.brokenLinks.length && !res.missingFiles.length &&
    !res.fullScreenLayers.length && !res.overflow390.length && switchOk && !errors.length;
  console.log(JSON.stringify(res, null, 1));
  console.log(ok ? 'ALL CHECKS PASSED' : 'CHECKS FAILED');
  await browser.close();
  process.exit(ok ? 0 : 1);
})();
