/* Presenter layer: extends the Presentation Architect runtime from outside (never edit the engine).
 * R replay · K pause/continue · Esc close/leave full screen · T/Shift+T talk timer · P presenter window · ? help
 * Must load before every other deck script: it wraps PA.onEnter / PA.onStep so hook work can be undone.
 * Markup contract for slide authors: scripts/README.md. Test: tools/test_controls.mjs. */
const PA = window.PA;
const gsap = window.gsap;
const doc = document;
const root = doc.documentElement;
const params = new URLSearchParams(location.search);
const PRINT = PA.mode === 'print';
const PRESENT = PA.mode === 'present';
const NOUI = PRINT || params.has('noui');
const engine = { on: PA.on, onEnter: PA.onEnter, onStep: PA.onStep, onLeave: PA.onLeave, next: PA.next, prev: PA.prev, go: PA.go };
const $ = (sel, ctx) => (ctx || doc).querySelector(sel);
const $all = (sel, ctx) => Array.from((ctx || doc).querySelectorAll(sel));
const intAttr = (el, name) => parseInt(el.getAttribute(name), 10) || 0;
const current = () => PA.slides[PA.index];

/* ------------------------------------------------------------------ muted navigation
 * Replay moves through an intermediate state synchronously; nobody else should hear about it. */
let muted = false;
PA.on = (fn) => engine.on((name, detail) => { if (!muted) fn(name, detail); });
window.addEventListener('pa:change', (e) => { if (muted) e.stopImmediatePropagation(); }, true);

/* ------------------------------------------------------------------ running animations */
const FOREVER = 1e7;
const rootAnims = () => (gsap ? gsap.globalTimeline.getChildren(false, true, true) : [])
  .filter((a) => !a.paused() && a.totalDuration() < FOREVER && a.totalProgress() < 1);
const cssAnims = () => (doc.getAnimations ? doc.getAnimations() : []).filter((a) => {
  const t = a.effect && a.effect.target;
  return t && t.closest('.pa-stage') && !t.closest('.pa-interactive');
});
const isFinite = (a) => a.effect.getComputedTiming().endTime !== Infinity;
const chartOf = (el) => (window.echarts ? window.echarts.getInstanceByDom(el) : null);
const chartClocks = () => $all('.pa-stage .pa-chart[data-chart]').map(chartOf).filter(Boolean).map((c) => c.getZr().animation);

function busy() {
  return rootAnims().length > 0
    || cssAnims().some((a) => a.playState === 'running' && isFinite(a))
    || chartClocks().some((c) => !c.isFinished());
}

/* Finish whatever is moving, so nothing is captured or left half-way. Charts need no help:
 * they run on their own clock and always reach their end. */
function settle() {
  for (let pass = 0; pass < 5; pass++) {
    const running = rootAnims();
    if (!running.length) break;
    running.forEach((a) => a.totalProgress(1));
  }
  cssAnims().forEach((a) => { if (isFinite(a)) try { a.finish(); } catch (e) { /* not finishable */ } });
}

/* ------------------------------------------------------------------ pause / continue */
let paused = false;
let held = { css: [], media: [], clocks: [] };
function pause() {
  if (paused) return;
  if (!PRESENT || !busy()) { toast('Nothing is moving right now'); return; }
  paused = true;
  if (gsap) gsap.globalTimeline.pause();
  held = {
    css: cssAnims().filter((a) => a.playState === 'running'),
    media: $all('.pa-stage video, .pa-stage audio').filter((m) => !m.paused),
    clocks: chartClocks()
  };
  held.css.forEach((a) => a.pause());
  held.media.forEach((m) => m.pause());
  held.clocks.forEach((c) => c.pause());
  $all('.pa-stage svg').forEach((s) => s.pauseAnimations && s.pauseAnimations());
  reflectPause();
}
function resume() {
  if (!paused) return;
  paused = false;
  if (gsap) gsap.globalTimeline.resume();
  held.css.forEach((a) => { try { a.play(); } catch (e) { /* element is gone */ } });
  held.media.forEach((m) => { const p = m.play(); if (p) p.catch(() => {}); });
  held.clocks.forEach((c) => c.resume());
  $all('.pa-stage svg').forEach((s) => s.unpauseAnimations && s.unpauseAnimations());
  held = { css: [], media: [], clocks: [] };
  reflectPause();
}
function reflectPause() {
  doc.body.classList.toggle('pax-paused', paused);
  refreshStatus();
}
/* Before any navigation: continue if paused, then complete the current build. */
function prepare() { resume(); settle(); }

/* ------------------------------------------------------------------ reversible hooks
 * The engine never undoes hook work when stepping back and never runs onStep hooks on a jump or in
 * the PDF. Here every hook runs in a gsap.context with an attribute snapshot, so it can be reverted,
 * and reconcile() makes "build n" always mean: enter hooks + step hooks 1..n, however we got there. */
const registry = { enter: {}, step: {} };
const live = new Map(); // slide -> { enter: record | null, steps: Map(step -> record) }
const slideId = (s) => s.id || 's' + (PA.slides.indexOf(s) + 1);
const hooksFor = (kind, s) => (registry[kind][slideId(s)] || []).concat(registry[kind]['*'] || []);
const stateOf = (s) => { if (!live.has(s)) live.set(s, { enter: null, steps: new Map() }); return live.get(s); };
PA.onEnter = (id, fn) => { (registry.enter[id] = registry.enter[id] || []).push(fn); };
PA.onStep = (id, fn) => { (registry.step[id] = registry.step[id] || []).push(fn); };

const ENGINE_CLASS = /^pa-(shown|gone|focus|current|leaving)$/;
const authorClasses = (value) => (value || '').split(/\s+/).filter((c) => c && !ENGINE_CLASS.test(c));
const SKIP = '.pa-interactive, .pa-chart, .notes, [data-anim="count"]';
function snapshot(s) {
  const els = [s].concat($all('*', s)).filter((el) => el === s || !el.closest(SKIP));
  return els.map((el) => ({
    el,
    attrs: Array.from(el.attributes).map((a) => [a.name, a.value]),
    leaf: el.firstElementChild ? null : el.textContent,
    text: Array.from(el.childNodes).filter((n) => n.nodeType === 3).map((n) => [n, n.data])
  }));
}
function restore(snap, s) {
  const mine = /^(data-current-step|aria-hidden|data-index|style)$/; // the engine's own on the section (style: transitions)
  snap.forEach(({ el, attrs, leaf, text }) => {
    const before = new Map(attrs);
    Array.from(el.attributes).forEach((a) => {
      if (!before.has(a.name) && a.name !== 'class' && !(el === s && mine.test(a.name))) el.removeAttribute(a.name);
    });
    before.forEach((value, name) => {
      if (name === 'class' || (el === s && mine.test(name))) return;
      if (el.getAttribute(name) !== value) {
        el.setAttribute(name, value);
        if ((name === 'style' || name === 'transform') && el._gsap) el._gsap.uncache = 1;
      }
    });
    const want = authorClasses(before.get('class'));
    const have = authorClasses(el.getAttribute('class'));
    have.filter((c) => !want.includes(c)).forEach((c) => el.classList.remove(c));
    want.filter((c) => !have.includes(c)).forEach((c) => el.classList.add(c));
    if (leaf !== null) { if (el.textContent !== leaf) el.textContent = leaf; return; }
    text.forEach(([node, data]) => { if (node.isConnected && node.data !== data) node.data = data; });
  });
}
/* A snapshot may hold the engine's own "from" values (it starts its presets before the hooks run).
 * Clear exactly the properties the engine itself clears at the end of a preset. */
const SHAPES = 'path,line,polyline,polygon,circle,ellipse,rect';
function scrub(host) {
  const hosts = (host.matches('[data-anim],[data-step]') ? [host] : []).concat($all('[data-anim],[data-step]', host));
  hosts.forEach((el) => {
    const targets = [el].concat($all('.pa-word', el));
    if (el.getAttribute('data-anim') === 'stagger') {
      const sel = el.getAttribute('data-stagger-selector');
      targets.push(...(sel ? $all(sel, el) : el.children));
    }
    gsap.set(targets, { clearProps: 'opacity,transform,filter,clipPath' + (el.getAttribute('data-anim') === 'highlight' ? ',backgroundSize' : '') });
    if (el.getAttribute('data-anim') === 'draw') {
      const shapes = (el.matches(SHAPES) ? [el] : $all(SHAPES, el)).filter((n) => !n.hasAttribute('data-keep-dash'));
      if (shapes.length) gsap.set(shapes, { clearProps: 'strokeDasharray,strokeDashoffset' });
    }
  });
}

function runHooks(kind, s, args) {
  const fns = hooksFor(kind, s);
  if (!fns.length || !gsap) return null;
  const record = { snap: snapshot(s), undo: [], timelines: [] };
  record.context = gsap.context(() => {
    fns.forEach((fn) => {
      try {
        const r = fn(Object.assign({}, args, { undo: (f) => record.undo.push(f) }));
        // A bare tween loses its undo data when the engine kills it, so it travels inside a timeline.
        if (r && typeof r.progress === 'function') record.timelines.push(r.getChildren ? r : gsap.timeline().add(r, 0));
      } catch (e) { console.error('[PA] hook error', kind, slideId(s), e); }
    });
  });
  return record;
}
function revert(record, s) {
  record.context.revert();
  record.undo.reverse().forEach((f) => { try { f(); } catch (e) { console.error('[PA] undo error', e); } });
  restore(record.snap, s);
}
const finish = (record) => record && record.timelines.forEach((t) => t.totalProgress(1));
function handToEngine(record) {
  if (!record || !record.timelines.length) return undefined;
  if (record.timelines.length === 1) return record.timelines[0];
  const all = gsap.timeline();
  record.timelines.forEach((t) => all.add(t, 0));
  return all;
}
function finalArgs(s, extra) {
  return Object.assign({ slide: s, index: PA.slides.indexOf(s), gsap, final: true, rtl: PA.rtl, profile: PA.motion, P: PA.profiles[PA.motion] }, extra);
}
/* Back to the slide's authored markup: used on hidden slides and right before an entrance replay. */
function resetHooks(s) {
  const st = live.get(s);
  if (!st || (!st.enter && !st.steps.size)) return;
  Array.from(st.steps.keys()).sort((a, b) => b - a).forEach((k) => revert(st.steps.get(k), s));
  if (st.enter) revert(st.enter, s);
  scrub(s);
  live.delete(s);
}
function reconcile(s, step) {
  const st = stateOf(s);
  const later = Array.from(st.steps.keys()).filter((k) => k > step).sort((a, b) => b - a);
  later.forEach((k) => {
    revert(st.steps.get(k), s);
    st.steps.delete(k);
    $all('[data-step="' + k + '"]', s).forEach(scrub);
  });
  if (!st.enter && hooksFor('enter', s).length) { st.enter = runHooks('enter', s, finalArgs(s)); finish(st.enter); }
  if (!hooksFor('step', s).length) return;
  for (let k = 1; k <= step; k++) {
    if (st.steps.has(k)) continue;
    finish(st.enter);
    const record = runHooks('step', s, finalArgs(s, { step: k }));
    finish(record);
    st.steps.set(k, record);
  }
}

const isDeckSlide = (s) => !!s && s.parentNode !== null;
engine.onEnter('*', (args) => {
  if (!isDeckSlide(args.slide)) return undefined;
  resetHooks(args.slide);
  const st = stateOf(args.slide);
  st.enter = runHooks('enter', args.slide, args);
  return handToEngine(st.enter);
});
engine.onStep('*', (args) => {
  const st = stateOf(args.slide);
  if (st.steps.has(args.step)) revert(st.steps.get(args.step), args.slide);
  const record = runHooks('step', args.slide, args);
  if (record) st.steps.set(args.step, record);
  return handToEngine(record);
});
engine.onLeave('*', ({ slide }) => {
  prepare();
  // Every other slide is hidden now: return its hook work to the authored state before it is shown again.
  Array.from(live.keys()).forEach((s) => { if (s !== slide) resetHooks(s); });
});

/* ------------------------------------------------------------------ navigation and replay */
PA.next = () => { prepare(); engine.next(); };
PA.prev = () => { prepare(); engine.prev(); };
PA.go = (i, opts) => { prepare(); return engine.go(i, opts); };

function replay() {
  const s = current();
  const step = PA.step;
  if (!PRESENT || !gsap || PA.motion === 'none') { toast('Animations are switched off'); return; }
  prepare();
  if (step > 0) {
    muted = true;
    engine.prev();
    void s.offsetWidth; // let the browser see the "before" state so CSS animations and transitions restart too
    settle();
    muted = false;
    engine.next();
    $all('.pa-chart[data-chart]', s).filter((el) => {
      const host = el.closest('[data-step]');
      return host && intAttr(host, 'data-step') === step;
    }).forEach(replayChart);
  } else {
    // PA.go to the current slide is a no-op, so leave to an unpainted stand-in and come straight back.
    const standIn = doc.createElement('section');
    const at = PA.index;
    muted = true;
    PA.slides.push(standIn);
    try {
      engine.go(PA.slides.length - 1, { instant: true });
      resetHooks(s);
      void s.offsetWidth;
      settle();
      engine.go(at, { instant: true, replay: true });
    } finally {
      PA.slides.pop();
      muted = false;
    }
    engine.go(at, { step: 0 }); // same slide: only refreshes counter, hash and listeners
  }
}
/* Same option the engine builds (runtime.js chartOption), because the engine only replays build-0 charts. */
function replayChart(el) {
  const inst = chartOf(el);
  const source = (window.PA_CHARTS || {})[el.getAttribute('data-chart')];
  if (!inst || !source) return;
  const cssVar = (name, fallback) => getComputedStyle($('.pa-stage')).getPropertyValue(name).trim() || fallback;
  const opt = typeof source === 'function' ? source({ rtl: PA.rtl, cssVar, final: false }) : JSON.parse(JSON.stringify(source));
  opt.animation = opt.animation !== false;
  opt.animationDuration = opt.animationDuration || Math.round(PA.profiles[PA.motion].dur * 1700);
  opt.animationEasing = opt.animationEasing || 'cubicOut';
  opt.animationDelay = opt.animationDelay || 0;
  inst.clear();
  inst.setOption(opt);
}

/* ------------------------------------------------------------------ talk timer and plan */
const store = {
  key: 'pax-timer:' + doc.title,
  read() { try { return JSON.parse(sessionStorage.getItem(this.key)); } catch (e) { return null; } },
  write(v) { try { v ? sessionStorage.setItem(this.key, JSON.stringify(v)) : sessionStorage.removeItem(this.key); } catch (e) { /* private mode */ } }
};
const minutes = (i) => { const v = parseFloat(PA.slides[i] && PA.slides[i].getAttribute('data-minutes')); return v > 0 ? v : 0; };
const plannedBefore = (i) => { let sum = 0; for (let k = 0; k < i; k++) sum += minutes(k); return sum * 60; };
let talk = null; // { t0: epoch ms, base: planned seconds that had passed when the timer started }
function startTalk(index) { talk = { t0: Date.now(), base: plannedBefore(index) }; store.write(talk); }
function resetTalk() {
  talk = null; store.write(null);
  if (PA.index > 0) startTalk(PA.index); // mid-talk reset: count from here, against the plan from here
  tick(); toast('Timer reset');
}
const clock = (sec) => {
  const t = Math.max(0, Math.round(sec));
  const h = Math.floor(t / 3600);
  const mm = String(Math.floor((t % 3600) / 60)).padStart(2, '0');
  return (h ? h + ':' : '') + mm + ':' + String(t % 60).padStart(2, '0');
};
function timing() {
  const base = talk ? talk.base : 0;
  const from = Math.max(0, plannedBefore(PA.index) - base);
  const to = Math.max(0, plannedBefore(PA.index + 1) - base);
  const total = plannedBefore(PA.slides.length) - base;
  const elapsed = talk ? Math.floor((Date.now() - talk.t0) / 1000) : 0;
  let state = 'idle', delta = 0;
  if (total <= 0) state = 'noplan';
  else if (talk && elapsed < from) { state = 'ahead'; delta = from - elapsed; }
  else if (talk && elapsed > to) { state = 'behind'; delta = elapsed - to; }
  else if (talk) state = 'ontime';
  return { running: !!talk, elapsed, from, to, total, state, delta };
}

/* ------------------------------------------------------------------ audience-screen UI */
let ui = null, timerOn = false, toastTimer = 0;
const HELP = [
  ['→ ↓ Space PgDn Enter', 'Next build or slide. If paused: continues, completes the build, moves on'],
  ['← ↑ PgUp Backspace', 'Previous build or slide (lands on the finished state)'],
  ['R', 'Replay this build (at build 0: the slide entrance)'],
  ['K', 'Pause / continue animations'],
  ['P', 'Presenter window: notes, cues, next build, timing'],
  ['T · Shift+T', 'Show or hide the talk timer · reset it'],
  ['N', 'Speaker notes on THIS screen (visible to the audience). No effect from the presenter window'],
  ['O', 'Slide overview'],
  ['Number, then Enter', 'Go to that slide'],
  ['Home · End', 'First · last slide'],
  ['F', 'Full screen'],
  ['B · W', 'Black · white screen'],
  ['A', 'Autoplay on / off'],
  ['Esc', 'Close help, overview, notes or black screen; otherwise leave full screen'],
  ['?', 'This help']
];
function buildUI() {
  if (NOUI || ui) return;
  ui = doc.createElement('div');
  ui.className = 'pax-ui';
  ui.innerHTML = '<div class="pax-paused-badge" role="status">Paused<kbd>K</kbd></div>'
    + '<div class="pax-timer" aria-label="Talk timer">00:00</div><div class="pax-toast" role="status"></div>';
  doc.body.appendChild(ui);
  const card = $('.pa-help-card');
  if (card) {
    card.innerHTML = '<h3>Presentation controls</h3><table>'
      + HELP.map((r) => '<tr><td><kbd>' + r[0] + '</kbd></td><td>' + r[1] + '</td></tr>').join('')
      + '</table><p>Pause freezes slide animations, charts and video. The talk timer and the audience countdown keep running.<br>'
      + 'In full screen the browser itself may use the first Esc; press Esc again to close an open panel.</p>';
    $('.pa-help').addEventListener('click', () => doc.body.classList.remove('pa-help-on'));
  }
  setInterval(tick, 500);
}
function presenterMessage(message, ms) { // shown in the presenter window only
  const n = popup && !popup.closed && $('.pv-message', popup.document);
  if (!n) return;
  n.textContent = message; clearTimeout(n._h); n._h = setTimeout(() => { n.textContent = ''; }, ms || 2500);
}
function toast(message, ms) {
  presenterMessage(message, ms);
  const el = ui && $('.pax-toast', ui);
  if (!el) return;
  el.textContent = message; el.classList.add('is-on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('is-on'), ms || 1800);
}
function toggleTimer() { timerOn = !timerOn; doc.body.classList.toggle('pax-timer-on', timerOn); tick(); }
function tick() {
  if (ui) $('.pax-timer', ui).textContent = clock(timing().elapsed);
  tickPopup();
}
function refreshStatus() {
  if (!popup || popup.closed) return;
  const w = popup.document;
  const on = (c) => doc.body.classList.contains(c);
  const flags = [];
  if (paused) flags.push('Animation paused');
  if (on('pa-notes-on')) flags.push('Notes are visible to the audience. Press Esc to hide them');
  if (on('pa-curtain-on')) flags.push('Audience screen is blanked');
  if (on('pa-overview-on')) flags.push('Overview is open');
  if (on('pa-help-on')) flags.push('Help is open');
  const box = $('.pv-flags', w);
  if (box) box.textContent = flags.join('  ·  ');
  const b = $('[data-a="pause"]', w);
  if (b) { b.textContent = paused ? 'Continue' : 'Pause'; b.classList.toggle('is-on', paused); }
}

/* ------------------------------------------------------------------ presenter window */
let popup = null, popupJob = 0;
const presenterHTML = () => '<!doctype html><html class="pax-presenter" lang="en" dir="ltr"><head><meta charset="utf-8"><title>Presenter: '
  + doc.title.replace(/[&<>]/g, '') + '</title>' + $all('style').map((s) => s.outerHTML).join('') + '</head><body>'
  + '<div class="pv"><header class="pv-bar">'
  + '<div class="pv-elapsed"><small>Elapsed</small><b>00:00</b></div>'
  + '<div class="pv-plan"><small>Planned by now</small><b></b></div>'
  + '<div class="pv-status" role="status"></div>'
  + '<div class="pv-pos"><small></small><b></b></div>'
  + '<div class="pv-clock"><small>Clock</small><b></b></div>'
  + '<nav class="pv-buttons"><button data-a="prev">Prev</button><button data-a="next">Next</button>'
  + '<button data-a="replay">Replay</button><button data-a="pause">Pause</button><button data-a="reset">Reset timer</button></nav></header>'
  + '<div class="pv-flags" role="alert"></div><div class="pv-message" role="status"></div>'
  + '<main class="pv-left"><div class="pv-box pv-cur"></div>'
  + '<section class="pv-cues"><div class="pv-cue-now"><small>This build</small><p></p></div><div class="pv-cue-next"><small>Next build</small><p></p></div></section></main>'
  + '<aside class="pv-side"><small class="pv-next-label">Next</small><div class="pv-box pv-next"></div><div class="pv-notes" tabindex="0"></div></aside>'
  + '</div></body></html>';

function openPresenter() {
  if (popup && !popup.closed) { popup.focus(); return; }
  let w = null;
  try { w = window.open('', 'pax-presenter-' + Date.now(), 'popup,width=1440,height=900'); } catch (e) { w = null; }
  if (!w || w.closed) { popup = null; toast('Pop-up blocked. Allow pop-ups for this file, then press P again', 6000); return; }
  popup = w;
  const d = w.document;
  d.open(); d.write(presenterHTML()); d.close();
  d.addEventListener('keydown', onPopupKey);
  d.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('button[data-a]');
    if (!b) return;
    ({ prev: PA.prev, next: PA.next, replay, pause: () => (paused ? resume() : pause()), reset: resetTalk })[b.dataset.a]();
    if (e.detail) b.blur(); // after a mouse click, Space must mean "next" again
  });
  w.addEventListener('resize', () => renderPopup());
  w.setInterval(() => { try { tick(); } catch (e) { /* deck window is gone */ } }, 500);
  renderPopup();
}
PA.presenter = openPresenter;
window.addEventListener('pagehide', () => { if (popup && !popup.closed) popup.close(); });

/* Keys pressed in the presenter window take the same path as keys on the audience screen. */
function onPopupKey(e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (onButton(e)) return;
  if (/^f$/i.test(latin(e))) {
    e.preventDefault();
    if (doc.fullscreenElement) doc.exitFullscreen();
    else if (root.requestFullscreen) root.requestFullscreen().catch(() => toast('The browser needs F pressed in the audience window for full screen', 5000));
    return;
  }
  if (/^n$/i.test(latin(e))) { // must never reach the audience screen
    e.preventDefault();
    presenterMessage('Your notes are already visible here. The audience screen has not changed.', 3500);
    return;
  }
  const copy = new KeyboardEvent('keydown', { key: e.key, code: e.code, shiftKey: e.shiftKey, repeat: e.repeat, bubbles: true, cancelable: true });
  doc.dispatchEvent(copy);
  if (copy.defaultPrevented) e.preventDefault();
}

const INLINE = ['opacity', 'transform', 'translate', 'rotate', 'scale', 'clip-path', 'filter', 'stroke-dasharray', 'stroke-dashoffset'];
function slideCopy(s, step, moving) {
  const c = s.cloneNode(true);
  c.classList.remove('pa-leaving'); c.classList.add('pa-current');
  c.removeAttribute('aria-hidden');
  INLINE.forEach((p) => c.style.removeProperty(p));
  $all('.notes', c).forEach((n) => n.remove());
  if (moving) $all('[style]', c).forEach((n) => INLINE.forEach((p) => n.style.removeProperty(p)));
  $all('[data-step]', c).forEach((n) => n.classList.toggle('pa-shown', intAttr(n, 'data-step') <= step));
  $all('[data-step-out]', c).forEach((n) => n.classList.toggle('pa-gone', step >= intAttr(n, 'data-step-out')));
  $all('[data-focus-at]', c).forEach((n) => n.classList.toggle('pa-focus', n.getAttribute('data-focus-at').split(',').map(Number).includes(step)));
  $all('video,audio', c).forEach((n) => { n.removeAttribute('autoplay'); n.muted = true; });
  const originals = $all('.pa-chart[data-chart]', s);
  $all('.pa-chart[data-chart]', c).forEach((n, i) => { if (!chartOf(originals[i])) n.innerHTML = chartPicture(originals[i]); });
  return c;
}
function chartPicture(el) { // a chart that has not been shown yet is empty in the deck; draw its final state
  const source = (window.PA_CHARTS || {})[el.getAttribute('data-chart')];
  if (!window.echarts || !source || !el.offsetWidth) return '';
  try {
    const cssVar = (name, fallback) => getComputedStyle(el).getPropertyValue(name).trim() || fallback;
    const opt = typeof source === 'function' ? source({ rtl: PA.rtl, cssVar, final: true }) : JSON.parse(JSON.stringify(source));
    opt.animation = false;
    const inst = window.echarts.init(null, 'pa', { renderer: 'svg', ssr: true, width: el.offsetWidth, height: el.offsetHeight });
    inst.setOption(opt);
    const svg = inst.renderToSVGString();
    inst.dispose();
    return svg;
  } catch (e) { return ''; }
}
function place(box, node) {
  const d = box.ownerDocument;
  const stage = d.createElement('div');
  stage.className = 'pa-stage pa-stage-clone';
  stage.style.transform = 'scale(' + box.clientWidth / (PA.meta.width || 1920) + ')';
  if (node) { stage.appendChild(d.importNode(node, true)); box.replaceChildren(stage); } else box.innerHTML = '<p class="pv-end">End of presentation</p>';
}
const notesOf = (s) => { const n = s && $('aside.notes, .notes', s); return n ? n.cloneNode(true) : null; };
function cue(s, step) {
  const n = notesOf(s);
  const li = n && $all('ol.cues > li', n).find((x) => intAttr(x, 'data-build') === step);
  return li ? li.innerHTML : '';
}
/* Called on every state change; re-renders once more when the animation has ended, so the copy is exact. */
function renderPopup() {
  clearTimeout(popupJob);
  if (!popup || popup.closed || !isDeckSlide(current())) return;
  const w = popup.document, s = current(), step = PA.step, last = PA.maxStep();
  const moving = busy() && !paused;
  place($('.pv-cur', w), slideCopy(s, step, moving));
  const nextIsBuild = step < last;
  const upcoming = nextIsBuild ? s : PA.slides[PA.index + 1];
  place($('.pv-next', w), upcoming ? slideCopy(upcoming, nextIsBuild ? step + 1 : 0, moving && nextIsBuild) : null);
  $('.pv-next-label', w).textContent = nextIsBuild ? 'Next: build ' + (step + 1) + ' of ' + last : upcoming ? 'Next: slide ' + (PA.index + 2) : 'Next';
  const notes = notesOf(s);
  if (notes) $all('ol.cues', notes).forEach((n) => n.remove());
  const box = $('.pv-notes', w);
  if (box.dataset.slide !== String(PA.index)) { box.scrollTop = 0; box.dataset.slide = PA.index; }
  box.innerHTML = notes && notes.innerHTML.trim() ? notes.innerHTML : '<p class="pv-none">No speaker notes for this slide.</p>';
  // Follow the builds: mark this build's paragraph and bring it into view once, so manual scrolling is kept.
  const mark = $all('p > b', box).find((b) => b.textContent === '[B' + step + ']');
  const at = PA.index + '.' + step;
  if (mark) {
    mark.parentElement.classList.add('pv-now');
    if (box.dataset.at !== at) box.scrollTop += mark.parentElement.getBoundingClientRect().top - box.getBoundingClientRect().top - 12;
  }
  box.dataset.at = at;
  const now = cue(s, step), then = nextIsBuild ? cue(s, step + 1) : cue(upcoming, 0);
  $('.pv-cue-now p', w).innerHTML = now || '<span class="pv-none">No cue for this build</span>';
  $('.pv-cue-now small', w).textContent = 'This build (' + step + ' of ' + last + ')';
  $('.pv-cue-next p', w).innerHTML = then || '<span class="pv-none">' + (upcoming ? 'No cue' : 'End of presentation') + '</span>';
  $('.pv-cue-next small', w).textContent = nextIsBuild ? 'Next build' : 'Next slide';
  const kind = s.getAttribute('data-cue');
  $('.pv-pos b', w).textContent = (PA.index + 1) + ' / ' + PA.slides.length;
  $('.pv-pos small', w).textContent = 'Slide' + (minutes(PA.index) ? ' · ' + minutes(PA.index) + ' min' : '') + (kind ? ' · ' + kind : '');
  refreshStatus(); tickPopup();
  if (moving) popupJob = setTimeout(waitForRest, 150);
}
function waitForRest() {
  if (busy() && !paused) { popupJob = setTimeout(waitForRest, 150); return; }
  renderPopup();
}
function tickPopup() {
  if (!popup || popup.closed || !popup.document || !$('.pv-elapsed b', popup.document)) return;
  const w = popup.document, t = timing();
  $('.pv-elapsed b', w).textContent = clock(t.elapsed);
  $('.pv-plan b', w).textContent = t.state === 'noplan' ? 'no plan' : clock(t.from) + ' to ' + clock(t.to);
  $('.pv-plan small', w).textContent = 'Planned by now' + (t.state === 'noplan' ? '' : ' (total ' + clock(t.total) + ')');
  $('.pv-clock b', w).textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const status = $('.pv-status', w);
  status.dataset.state = t.state;
  status.textContent = { idle: 'Starts on first advance', noplan: '', ontime: 'On time' }[t.state]
    ?? clock(t.delta) + (t.state === 'ahead' ? ' ahead' : ' behind');
}

/* ------------------------------------------------------------------ keyboard */
const NAV = new Set(['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter', 'ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace', 'Home', 'End']);
/* Arabic, Hebrew, Cyrillic… layouts: use the physical key so R is still R. */
const latin = (e) => (e.key && e.key.length === 1 && e.key.charCodeAt(0) > 127 && /^Key[A-Z]$/.test(e.code || '')
  ? (e.shiftKey ? e.code.slice(3) : e.code.slice(3).toLowerCase()) : e.key);
const onButton = (e) => (e.key === ' ' || e.key === 'Enter') && e.target && e.target.closest && !!e.target.closest('button,a[href],[role="button"]');
function escape() {
  const layer = ['pa-help-on', 'pa-overview-on', 'pa-notes-on', 'pa-curtain-on'].find((c) => doc.body.classList.contains(c));
  if (layer) doc.body.classList.remove(layer);
  else if (doc.fullscreenElement) doc.exitFullscreen().catch(() => {});
  else if (doc.webkitFullscreenElement) doc.webkitExitFullscreen();
}
window.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const t = e.target;
  if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName || ''))) return;
  if (onButton(e)) { e.stopPropagation(); return; } // the focused button handles it; the deck stays put
  const key = latin(e);
  const mine = { r: replay, k: () => (paused ? resume() : pause()), p: openPresenter, t: () => (e.shiftKey ? resetTalk() : toggleTimer()), escape }[key.toLowerCase()];
  if (mine) {
    e.preventDefault(); e.stopImmediatePropagation();
    if (!e.repeat) mine();
  } else if (key !== e.key) { // engine shortcut typed on a non-Latin layout
    e.preventDefault(); e.stopImmediatePropagation();
    doc.dispatchEvent(new KeyboardEvent('keydown', { key, code: e.code, shiftKey: e.shiftKey, bubbles: true, cancelable: true }));
  } else if (NAV.has(key)) prepare();
  setTimeout(refreshStatus, 0);
}, true);
/* The engine also advances on click, swipe and hash change, with its private functions. */
window.addEventListener('click', (e) => {
  if (e.detail && e.target.closest) { const b = e.target.closest('.pa-stage button'); if (b) b.blur(); }
  if (PA.meta.clickToAdvance !== false && e.target.closest && e.target.closest('.pa-stage:not(.pa-stage-clone)')
    && !e.target.closest('a,button,input,textarea,select,video,audio,.pa-interactive,[data-no-advance]')) prepare();
}, true);
window.addEventListener('hashchange', prepare, true);

/* ------------------------------------------------------------------ wiring */
let seen = null;
engine.on((name) => {
  if (name === 'pa:ready' && PRINT) { PA.slides.forEach((s, i) => reconcile(s, PA.maxStep(i))); return; }
  if (name !== 'pa:change' || !isDeckSlide(current())) return;
  reconcile(current(), PA.step);
  if (muted || PRINT) return;
  if (paused) resume(); // autoplay moved on while paused
  buildUI();
  const now = { index: PA.index, step: PA.step };
  if (!seen) {
    const saved = store.read();
    if (saved && now.index > 0 && Date.now() - saved.t0 < 4 * 3600e3) talk = saved; else store.write(null);
  } else if (PRESENT && !talk && (now.index > seen.index || (now.index === seen.index && now.step > seen.step))) startTalk(now.index);
  if (seen && now.index !== seen.index) {
    const f = doc.activeElement;
    if (f && f !== doc.body && f.closest('.pa-stage') && !current().contains(f)) f.blur();
  }
  seen = now;
  tick();
  setTimeout(renderPopup, 0);
});
window.addEventListener('ix:change', () => setTimeout(renderPopup, 0));

window.PAX = { replay, pause, resume, busy, settle, timing, resetTimer: resetTalk, get paused() { return paused; }, get popup() { return popup; } };
