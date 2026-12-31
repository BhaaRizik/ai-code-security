#!/usr/bin/env node
// Browser test of the presenter layer. Usage:
//   node test_controls.mjs <deck-dir | presentation.html> [--slides 3,7] [--quick]
// Opens the built file from disk. --quick skips the per-build walks. Exit code 1 on any failure.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const require = createRequire(path.join(process.env.PA_HOME || path.join(os.homedir(), 'presentation-architect'), 'package.json'));
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const target = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--slides');
if (!target) { console.error('Usage: test_controls.mjs <deck-dir | presentation.html> [--slides 3,7] [--quick]'); process.exit(2); }
const file = path.resolve(fs.statSync(target).isDirectory() ? path.join(target, 'presentation.html') : target);
const quick = args.includes('--quick');
const only = args.includes('--slides') ? args[args.indexOf('--slides') + 1].split(',').map(Number) : null;
const url = (q = '') => pathToFileURL(file).href + q;

const results = {}; let failures = 0;
function check(group, name, ok, detail = '') {
  const g = (results[group] = results[group] || { pass: 0, fail: 0, skip: 0 });
  if (ok) { g.pass++; return; }
  g.fail++; failures++;
  console.log(`  FAIL [${group}] ${name}${detail ? ' :: ' + detail : ''}`);
}
const skip = (group, why) => { (results[group] = results[group] || { pass: 0, fail: 0, skip: 0 }).skip++; console.log(`  SKIP [${group}] ${why}`); };

const browser = await chromium.launch({ args: ['--font-render-hinting=none'] });
const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'no-preference' });
const errors = [];
function watch(p, tag) {
  p.on('console', (m) => { if (m.type() === 'error') errors.push(`${tag}: ${m.text()}`); });
  p.on('pageerror', (e) => errors.push(`${tag}: ${e.message}`));
}
context.on('page', (p) => watch(p, 'page'));

// Observable state of the current slide: every element's computed style, geometry, text and classes.
function installProbe() {
  const PROPS = ['opacity', 'visibility', 'display', 'transform', 'translate', 'rotate', 'scale', 'clip-path', 'filter', 'stroke-dasharray', 'stroke-dashoffset',
    'background-size', 'background-color', 'color', 'fill', 'stroke', 'letter-spacing', 'font-size', 'width', 'height'];
  const ATTRS = ['d', 'x', 'y', 'x1', 'x2', 'y1', 'y2', 'cx', 'cy', 'r', 'points', 'transform', 'data-x', 'data-state'];
  const norm = (v) => String(v)
    .replace(/zr\d+-[\w-]+/g, 'zr').replace(/-?\d*\.\d+(e-?\d+)?/g, (n) => { const r = Math.round(+n * 100) / 100; return String(Object.is(r, -0) ? 0 : r); })
    .replace(/^matrix\(1, 0, 0, 1, 0, 0\)$/, 'none').replace(/^0px 0px$|^0px$/, 'none');
  window.__probe = () => {
    const s = window.PA.slides[window.PA.index];
    const out = [];
    [s, ...s.querySelectorAll('*')].forEach((el) => {
      if (el.closest('.notes, .pa-interactive') || el.parentElement.closest('[data-step]:not(.pa-shown) .pa-chart') // a chart is drawn on first reveal, unseen until then
         || el.matches('.pa-word, .pa-mask, defs, defs *, style')) return;
      const cs = getComputedStyle(el), b = el.getBoundingClientRect(), inSvg = !!el.ownerSVGElement;
      const cls = [...el.classList].filter((c) => c !== 'pa-leaving' && !/^zr/.test(c)).sort().join('.');
      const own = el.querySelector('*:not(.pa-word):not(.pa-mask)') ? '' : el.textContent;
      out.push([el.tagName.toLowerCase() + (el.id && !/^zr/.test(el.id) ? '#' + el.id : '') + (cls ? '.' + cls : ''), own,
        PROPS.map((p) => p + '=' + (inSvg && /width|height/.test(p) ? '' : norm(cs.getPropertyValue(p)))).join(';'),
        ATTRS.map((a) => (el.hasAttribute(a) ? a + '=' + norm(el.getAttribute(a)) : '')).join(''),
        [b.x, b.y, b.width, b.height].map((n) => Math.round(n)).join(',')].join(' | '));
    });
    return out;
  };
}
await context.addInitScript(installProbe);
const page = await context.newPage();
async function open(q = '', p = page) {
  await p.goto('about:blank');
  await p.goto(url(q), { waitUntil: 'load' });
  await p.waitForFunction(() => document.documentElement.getAttribute('data-pa-ready') === '1', null, { timeout: 60000 });
}
const probe = () => page.evaluate(() => window.__probe());
const at = () => page.evaluate(() => ({ i: window.PA.index, n: window.PA.step, max: window.PA.maxStep(), total: window.PA.total }));
const key = (k) => page.keyboard.press(k);
const wait = (ms) => page.waitForTimeout(ms);
const body = (c) => page.evaluate((x) => document.body.classList.contains(x), c);
// Rest = the layer says nothing runs AND two samples agree (does not rely on the layer alone).
async function rest() {
  await page.waitForFunction(() => !window.PAX.busy(), null, { timeout: 20000, polling: 50 });
  let a = JSON.stringify(await probe());
  for (let k = 0; k < 40; k++) { await wait(60); const b = JSON.stringify(await probe()); if (a === b) return JSON.parse(b); a = b; }
  throw new Error('slide never comes to rest');
}
function diff(a, b) {
  if (a.length !== b.length) return `element count ${a.length} vs ${b.length}`;
  for (let k = 0; k < a.length; k++) if (a[k] !== b[k]) {
    const x = a[k].split(/ \| |;/), y = b[k].split(/ \| |;/), j = x.findIndex((v, q) => v !== y[q]);
    return `${x[0]}: "${x[j]}" became "${y[j]}"`;
  }
  return '';
}
const same = (g, name, a, b) => { const d = diff(a, b); check(g, name, !d, d); };
const goto = async (i, n = 0) => { await page.evaluate(([a, b]) => window.PA.go(a, { step: b, instant: true, replay: true }), [i, n]); return rest(); };
const tag = (s) => `slide ${s.i + 1} build ${s.n}`;

console.log(`Deck: ${file}`);
await open();
const total = (await at()).total;
const wanted = (i) => !only || only.includes(i + 1);

/* ---------- every slide, every build ---------- */
if (!quick) {
  const ref = new Map();
  let builds = 0, frozen = 0;
  await goto(0);
  for (;;) { // walk 1: R lands in the same state; also when interrupted by itself
    const s = await at();
    const a = await rest();
    ref.set(`${s.i}/${s.n}`, a); builds++;
    if (wanted(s.i)) {
      await key('r');
      const moved = await page.evaluate(() => window.PAX.busy());
      same('replay equality', tag(s), a, await rest());
      const e = await at();
      check('replay keeps position', tag(s), e.i === s.i && e.n === s.n && e.total === s.total);
      await key('r'); await wait(140); await key('r');
      same('replay during replay', tag(s), a, await rest());
      if (moved) {
        await key('r'); await wait(160); await key('k');
        if (await page.evaluate(() => window.PAX.paused)) {
          frozen++;
          await wait(60); // CSS animations stop on the next frame
          const p1 = await probe(); await wait(450); const p2 = await probe();
          same('pause freezes', tag(s), p1, p2);
          check('pause badge', tag(s), await page.locator('.pax-paused-badge').isVisible());
          await key('k');
          check('continue', tag(s), !(await page.evaluate(() => window.PAX.paused)) && !(await page.locator('.pax-paused-badge').isVisible()));
          same('continue reaches the end state', tag(s), a, await rest());
        }
      }
    }
    if (s.i === total - 1 && s.n === s.max) break;
    await key('ArrowRight');
  }
  console.log(`  ${total} slides, ${builds} slide/build states, ${frozen} paused mid-animation`);

  await goto(0);
  for (;;) { // walk 2: next while paused, on every build
    const s = await at();
    if (s.i === total - 1 && s.n === s.max) break;
    await key('r'); await wait(120); await key('k');
    const was = await page.evaluate(() => window.PAX.paused);
    await key('ArrowRight');
    const e = await at();
    const expected = s.n < s.max ? [s.i, s.n + 1] : [s.i + 1, 0];
    if (was && wanted(s.i)) check('next while paused advances', tag(s), e.i === expected[0] && e.n === expected[1] && !(await page.evaluate(() => window.PAX.paused)), JSON.stringify(e));
    if (wanted(e.i)) same('state after next while paused', tag(e), ref.get(`${e.i}/${e.n}`), await rest());
  }
  const back = async (group) => {
    for (;;) {
      const s = await at();
      if (wanted(s.i)) same(group, tag(s), ref.get(`${s.i}/${s.n}`), await rest());
      if (s.i === 0 && s.n === 0) break;
      await key('ArrowLeft');
    }
  };
  await back('back equals forward');
  for (let k = 0; k < builds - 1; k++) { await key('ArrowRight'); await wait(35); } // walk 3: impatient clicking
  const end = await at();
  check('rapid next reaches the end', 'position', end.i === total - 1 && end.n === end.max, JSON.stringify(end));
  await back('back after rapid next');
  for (let k = 0; k < builds - 1; k++) { await key('ArrowRight'); await wait(10); if (k % 2) { await key('ArrowLeft'); await key('ArrowRight'); } }
  await rest();
  await goto(0);
  for (;;) {
    const s = await at();
    if (wanted(s.i)) same('second pass equals first', tag(s), ref.get(`${s.i}/${s.n}`), await rest());
    if (s.i === total - 1 && s.n === s.max) break;
    await key('ArrowRight');
  }
  await open('#/' + total + '/99'); // walk 4: slides never seen before, entered from behind
  await page.evaluate(() => window.PA.go(window.PA.total - 1, { step: 'last', instant: true }));
  await back('back into unvisited slides');
}

/* ---------- keys ---------- */
await open();
const K = 'keys';
await key('Escape'); await wait(50);
check(K, 'Esc alone does not open the overview', !(await body('pa-overview-on')));
for (const [k, cls, what] of [['?', 'pa-help-on', 'help'], ['o', 'pa-overview-on', 'overview'], ['n', 'pa-notes-on', 'notes'], ['b', 'pa-curtain-on', 'black screen']]) {
  await key(k); check(K, `${k} opens ${what}`, await body(cls));
  await key('Escape'); check(K, `Esc closes ${what}`, !(await body(cls)) && !(await body('pa-overview-on')));
}
await key('?');
const help = await page.locator('.pa-help-card').innerText();
check(K, 'help card lists the new keys', ['Replay', 'Pause', 'Presenter window', 'talk timer', 'Esc'].every((t) => help.includes(t)));
const fits = await page.evaluate(() => { const c = document.querySelector('.pa-help-card'); return c.scrollHeight <= c.clientHeight + 1; });
check(K, 'help card fits without scrolling at 1280x720', fits);
await key('Escape');
await key('f'); await wait(300);
if (await page.evaluate(() => !!document.fullscreenElement)) {
  await key('?'); await key('Escape'); await wait(100);
  check(K, 'Esc in full screen closes help first', !(await body('pa-help-on')) && await page.evaluate(() => !!document.fullscreenElement));
  await key('Escape'); await wait(300);
  check(K, 'Esc leaves full screen', await page.evaluate(() => !document.fullscreenElement) && !(await body('pa-overview-on')));
} else skip(K, 'full screen is not available in this browser');
if (total > 2) {
  await page.keyboard.type('3'); await key('Enter');
  check(K, 'number + Enter', (await at()).i === 2);
}
await key('End'); let pos = await at(); check(K, 'End', pos.i === total - 1 && pos.n === pos.max);
await key('Home'); check(K, 'Home', (await at()).i === 0);
await rest();
await key('k'); check(K, 'K with nothing moving does not get stuck in pause', !(await page.evaluate(() => window.PAX.paused)));
await page.evaluate(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'خ', code: 'KeyO', bubbles: true, cancelable: true })));
check(K, 'shortcuts work on a non-Latin layout', await body('pa-overview-on')); await key('Escape');

/* ---------- timer ---------- */
const T = 'timer';
await page.evaluate(() => sessionStorage.clear()); await open();
const timing = () => page.evaluate(() => window.PAX.timing());
check(T, 'hidden by default', !(await page.locator('.pax-timer').isVisible()));
check(T, 'not running before the first advance', !(await timing()).running);
await key('t'); check(T, 'T shows it', await page.locator('.pax-timer').isVisible());
await key('ArrowRight'); await wait(1300);
check(T, 'runs after the first advance', (await timing()).running && (await timing()).elapsed >= 1);
await page.reload(); await page.waitForFunction(() => document.documentElement.getAttribute('data-pa-ready') === '1');
check(T, 'survives a reload', (await timing()).running || (await at()).i === 0);
await key('Home'); await key('Shift+T');
const zero = await timing(); check(T, 'Shift+T resets', !zero.running && zero.elapsed === 0);
await key('t'); await key('t'); check(T, 'T hides it again', !(await page.locator('.pax-timer').isVisible()));
const plan = await page.evaluate(() => window.PA.slides.map((s) => s.getAttribute('data-minutes')));
const missing = plan.map((m, i) => (m > 0 ? 0 : i + 1)).filter(Boolean);
if (missing.length) skip(T, 'slides without data-minutes: ' + missing.join(', '));
check(T, 'plan is the sum of data-minutes', Math.abs(zero.total - plan.reduce((a, m) => a + (+m || 0), 0) * 60) < 0.01);
if (!missing.length) {
  await key('ArrowRight'); await key('End'); await wait(100); check(T, 'reports ahead', (await timing()).state === 'ahead', JSON.stringify(await timing()));
  await page.evaluate(() => { const n = Date.now; Date.now = () => n() + 3600e3 * 3; });
  check(T, 'reports behind', (await timing()).state === 'behind', JSON.stringify(await timing()));
}

/* ---------- presenter window ---------- */
const W = 'presenter window';
await page.evaluate(() => sessionStorage.clear()); await open();
const openPopup = async () => { const [p] = await Promise.all([context.waitForEvent('page'), key('p')]); await p.waitForSelector('.pv-cur .slide'); return p; };
let pop = await openPopup();
check(W, 'has current, next, notes, clock, plan', await pop.evaluate(() => ['.pv-cur .slide', '.pv-next', '.pv-notes', '.pv-clock b', '.pv-plan b', '.pv-elapsed b'].every((q) => document.querySelector(q))));
const noteText = (await page.evaluate(() => { const n = document.createElement('div'); n.innerHTML = window.PA.notes(0); n.querySelectorAll('ol.cues').forEach((x) => x.remove()); return n.textContent; })).trim().slice(0, 40);
check(W, 'shows the notes', noteText !== '' && (await pop.evaluate(() => document.querySelector('.pv-notes').textContent)).includes(noteText));
for (const [k, fn] of [['ArrowRight', (a, b) => b.i > a.i || b.n > a.n], ['ArrowLeft', (a, b) => b.i < a.i || b.n < a.n], [' ', (a, b) => b.i > a.i || b.n > a.n]]) {
  const a = await at(); await pop.keyboard.press(k); check(W, `key "${k}"`, fn(a, await at()));
}
await rest();
await pop.locator('button[data-a="next"]').click(); await pop.locator('button[data-a="prev"]').click();
const before = await at();
await pop.keyboard.press(' '); check(W, 'Space after clicking a button still means next', JSON.stringify(await at()) !== JSON.stringify(before));
await pop.keyboard.press('t'); check(W, 'T from the window', await body('pax-timer-on')); await pop.keyboard.press('t');
await pop.keyboard.press('o'); check(W, 'O from the window', await body('pa-overview-on')); await pop.keyboard.press('Escape'); check(W, 'Esc from the window', !(await body('pa-overview-on')));
for (const k of ['n', 'Shift+N']) {
  await pop.keyboard.press(k); await wait(50);
  check(W, `${k} in the window leaves the audience screen alone`, !(await body('pa-notes-on')) && !(await page.locator('.pa-notes-panel').isVisible()) && !(await page.locator('.pax-toast.is-on').count()));
  check(W, `${k} in the window shows a short message there`, (await pop.locator('.pv-message').innerText()).includes('already visible here'));
}
await key('n'); await wait(50);
check(W, 'warns when notes are on the audience screen', (await pop.locator('.pv-flags').innerText()).includes('visible to the audience'));
await pop.keyboard.press('Escape'); check(W, 'Esc in the window hides notes on the audience screen', !(await body('pa-notes-on')));
await pop.keyboard.press('r'); await wait(100); await pop.keyboard.press('k');
check(W, 'R and K from the window', await page.evaluate(() => window.PAX.paused) && (await pop.locator('button[data-a="pause"]').innerText()) === 'Continue');
await pop.locator('button[data-a="pause"]').click(); check(W, 'Continue button', !(await page.evaluate(() => window.PAX.paused)));
await rest(); await pop.locator('button[data-a="replay"]').click(); check(W, 'Replay button', await page.evaluate(() => window.PAX.busy()));
let cueCount = 0; const cueMissing = [];
for (let i = 0; i < total; i++) {
  const max = await page.evaluate((k) => window.PA.maxStep(k), i);
  for (let n = 0; n <= max; n++) {
    await page.evaluate(([a, b]) => window.PA.go(a, { step: b, instant: true }), [i, n]); await wait(30);
    const r = await page.evaluate(([a, b]) => {
      const li = window.PA.slides[a].querySelector(`.notes ol.cues > li[data-build="${b}"]`);
      return { want: li && li.textContent.trim(), shown: window.PAX.popup.document.querySelector('.pv-cue-now p').textContent.trim(), listed: !!window.PAX.popup.document.querySelector('.pv-notes ol.cues') };
    }, [i, n]);
    if (r.want === null) cueMissing.push(`${i + 1}/${n}`); else { cueCount++; check(W, `cue of slide ${i + 1} build ${n}`, r.shown === r.want && !r.listed, r.shown); }
  }
}
if (cueMissing.length) skip(W, 'no cue in markup for: ' + cueMissing.join(', '));
// Presenter copy matches the audience slide once at rest
await rest(); await wait(400);
check(W, 'current copy matches the audience slide', await page.evaluate(() => {
  const vis = (r) => [...r.querySelectorAll('*')].filter((e) => !e.closest('.notes')).map((e) => { const c = e.ownerDocument.defaultView.getComputedStyle(e); return e.tagName + c.visibility + c.opacity; }).join();
  return vis(window.PA.slides[window.PA.index]) === vis(window.PAX.popup.document.querySelector('.pv-cur .slide'));
}));
await pop.close(); await key('ArrowLeft'); await rest();
pop = await openPopup(); check(W, 'reopens after closing', (await pop.locator('.pv-cur .slide').count()) === 1);
await page.reload(); await wait(300); check(W, 'closes when the deck reloads', pop.isClosed());
await page.waitForFunction(() => document.documentElement.getAttribute('data-pa-ready') === '1');
await page.evaluate(() => { window.open = () => null; }); await key('p');
check(W, 'blocked pop-up shows a message', (await page.locator('.pax-toast').innerText()).includes('Pop-up blocked'));

/* ---------- notes stay private ---------- */
const N = 'notes privacy';
await open();
for (let i = 0; i < total; i++) {
  await page.evaluate((k) => window.PA.go(k, { instant: true, step: 'last' }), i);
  check(N, `slide ${i + 1}`, await page.evaluate(() => [...document.querySelectorAll('.notes, .pa-notes-panel')].every((n) => !n.checkVisibility())));
}
await key('n'); check(N, 'N shows the panel', await page.locator('.pa-notes-panel').isVisible()); await key('n');

/* ---------- interactions ---------- */
const X = 'interactions';
await page.evaluate(() => sessionStorage.clear()); await open();
const where = (sel) => page.evaluate((q) => { const e = document.querySelector(q); return e ? window.PA.slides.indexOf(e.closest('.slide')) : -1; }, sel);
// Last build in which the element is still shown (a cue or timer may leave with data-step-out).
const showAll = async (sel) => { await page.evaluate((q) => {
  const e = document.querySelector(q), i = window.PA.slides.indexOf(e.closest('.slide')), out = e.closest('[data-step-out]');
  window.PA.go(i, { instant: true, step: out ? +out.getAttribute('data-step-out') - 1 : 'last' });
}, sel); await rest(); };
if (await where('.ix-poll[data-poll="opening"]') >= 0) {
  const o = '.ix-poll[data-poll="opening"]', c = '.ix-poll[data-compare="opening"]';
  await showAll(o);
  check(X, 'empty poll shows no numbers', !/\d/.test(await page.locator(`${o} .ix-foot`).innerText()) && (await page.locator(`${o} .ix-value`).allInnerTexts()).join('') === '');
  const p0 = await at();
  await page.locator(`${o} .ix-plus`).nth(0).click(); await page.locator(`${o} .ix-plus`).nth(0).click(); await page.locator(`${o} .ix-plus`).nth(1).click({ modifiers: ['Shift'] });
  check(X, 'votes count', JSON.stringify(await page.evaluate(() => window.IX.tally('opening').slice(0, 2))) === '[2,10]');
  check(X, 'voting does not advance', JSON.stringify(await at()) === JSON.stringify(p0));
  await page.locator(`${o} .ix-minus`).nth(1).click();
  await page.locator(`${o} .ix-plus`).nth(1).focus(); await key('Enter');
  check(X, 'keyboard vote, minus', JSON.stringify(await page.evaluate(() => window.IX.tally('opening').slice(0, 2))) === '[2,10]' && JSON.stringify(await at()) === JSON.stringify(p0));
  check(X, 'total', (await page.locator(`${o} .ix-total`).innerText()) === '12 votes');
  await page.reload(); await page.waitForFunction(() => document.documentElement.getAttribute('data-pa-ready') === '1');
  check(X, 'tally survives a reload', JSON.stringify(await page.evaluate(() => window.IX.tally('opening').slice(0, 2))) === '[2,10]');
  if (await page.locator(c).count()) {
    await showAll(c);
    check(X, 'opening result hidden before the first closing vote', !(await page.locator(`${c} .ix-legend`).isVisible()));
    await page.locator(`${c} .ix-plus`).nth(1).click(); await wait(500);
    check(X, 'before/after appears', (await page.locator(`${c} .ix-legend`).isVisible()) && (await page.locator(`${c} .ix-value`).nth(0).innerText()).includes('was 17%'));
    await page.locator(`${c} .ix-reset`).click();
    check(X, 'reset closing leaves opening', await page.evaluate(() => window.IX.tally('opening')[1]) === 10);
  } else skip(X, 'no comparing poll');
  await showAll(o); await page.locator(`${o} .ix-reset`).click();
  if (await page.locator(c).count()) {
    await showAll(c); await page.locator(`${c} .ix-plus`).nth(0).click();
    check(X, 'closing poll works without an opening tally', !(await page.locator(`${c} .ix-legend`).isVisible()) && (await page.locator(`${c} .ix-value`).nth(0).innerText()).includes('100%'));
  }
  await page.addInitScript(() => { Object.defineProperty(window, 'sessionStorage', { configurable: true, get() { if (window.__block !== false) throw new Error('blocked'); } }); });
  await open(); await showAll(o); await page.locator(`${o} .ix-plus`).nth(0).click();
  check(X, 'works when storage is blocked', await page.evaluate(() => window.IX.tally('opening')[0]) === 1);
} else skip(X, 'no opening poll');
if (await where('.ix-timer') >= 0) {
  await showAll('.ix-timer');
  const t = page.locator('.ix-timer').first(), state = () => t.getAttribute('data-state');
  const face = () => t.locator('.ix-timer-face').innerText();
  const f0 = await face(); await wait(1200);
  check(X, 'countdown never starts by itself', (await state()) === 'ready' && (await face()) === f0);
  const seconds = +(await t.getAttribute('data-seconds'));
  await t.locator('.ix-timer-main').click(); await wait(1200); check(X, 'countdown runs', (await state()) === 'running' && (await face()) !== f0);
  await t.locator('.ix-timer-main').click(); const f1 = await face(); await wait(1100); check(X, 'countdown pauses', (await state()) === 'paused' && (await face()) === f1);
  await t.locator('.ix-timer-reset').click(); check(X, 'countdown resets', (await face()) === f0);
  if (seconds <= 5) { await t.locator('.ix-timer-main').click(); await wait(seconds * 1000 + 400); check(X, 'countdown ends', (await state()) === 'done'); await t.locator('.ix-timer-reset').click(); }
  await t.locator('.ix-timer-main').click();
  const a = await at(); const canMove = a.i < total - 1 || a.n < a.max;
  if (canMove) { await key('ArrowRight'); const b = await at(); check(X, 'a running countdown does not block →', b.i > a.i || b.n > a.n); }
} else skip(X, 'no countdown');

/* ---------- final and print modes ---------- */
const M = 'print/final';
for (const q of ['?print', '?final']) {
  const p = await context.newPage(); await open(q, p);
  check(M, `${q}: no poll or countdown controls`, (await p.locator('.ix-poll button, .ix-timer button').count()) === 0);
  check(M, `${q}: no presenter UI visible`, await p.evaluate(() => [...document.querySelectorAll('.pax-ui > div')].every((n) => getComputedStyle(n).visibility === 'hidden')));
  if (q === '?print') check(M, 'print adds no UI at all', (await p.locator('.pax-ui').count()) === 0);
  await p.close();
}
check('console', 'zero errors', errors.length === 0, [...new Set(errors)].slice(0, 8).join(' || '));

await browser.close();
console.log('');
let pass = 0;
for (const [g, r] of Object.entries(results)) { pass += r.pass; console.log(`${r.fail ? 'FAIL' : 'ok  '} ${g.padEnd(34)} ${r.pass} passed, ${r.fail} failed${r.skip ? `, ${r.skip} skipped` : ''}`); }
console.log(`\n${pass} passed, ${failures} failed`);
process.exit(failures ? 1 : 0);
