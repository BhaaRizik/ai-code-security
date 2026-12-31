/* Audience interactions, all operated by the presenter, offline, no external services.
 * .ix-poll (hand-count tallies, optional before/after) · .ix-timer (countdown) · .ix-cue (what to do, how long)
 * Markup contract: scripts/README.md. */
const PA = window.PA;
const doc = document;
const STATIC = PA.mode !== 'present'; // PDF and previews: no controls, no stored tallies
const $all = (sel, ctx) => Array.from((ctx || doc).querySelectorAll(sel));
const el = (tag, cls, text) => { const n = doc.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
const button = (cls, text, label) => { const b = el('button', cls, text); b.type = 'button'; b.setAttribute('aria-label', label); return b; };
const changed = () => window.dispatchEvent(new CustomEvent('ix:change'));

/* ---------- poll ---------- */
const tallies = {}; // poll id -> number[]
const key = (id) => 'ix-poll:' + doc.title + ':' + id;
function load(id, size) {
  if (tallies[id]) return;
  let saved = null;
  if (!STATIC) try { saved = JSON.parse(sessionStorage.getItem(key(id))); } catch (e) { /* storage may be blocked on file:// */ }
  const valid = Array.isArray(saved) && saved.length === size && saved.every((n) => Number.isInteger(n) && n >= 0);
  tallies[id] = valid ? saved : new Array(size).fill(0);
}
function save(id) { try { sessionStorage.setItem(key(id), JSON.stringify(tallies[id])); } catch (e) { /* memory only */ } }
const sum = (list) => list.reduce((a, b) => a + b, 0);
const optionsOf = (node) => (node.getAttribute('data-options') || '').split('|').map((s) => s.trim()).filter(Boolean);

const polls = $all('.ix-poll[data-poll]').map((node) => {
  const id = node.getAttribute('data-poll');
  const before = node.getAttribute('data-compare');
  const source = before && doc.querySelector('.ix-poll[data-poll="' + before + '"]');
  const options = optionsOf(node).length ? optionsOf(node) : source ? optionsOf(source) : [];
  if (!options.length) console.error('[ix] poll "' + id + '" has no data-options');
  const beforeOptions = source ? optionsOf(source) : [];
  load(id, options.length);
  if (source) load(before, beforeOptions.length);
  node.classList.add('pa-interactive', 'is-empty');
  node.classList.toggle('is-static', STATIC);
  node.setAttribute('role', 'group');
  node.replaceChildren();
  const poll = { node, id, before: source ? before : null, rows: [] };
  options.forEach((label, i) => {
    const row = el('div', 'ix-row');
    const track = el('div', 'ix-track');
    const was = el('i', 'ix-was'), fill = el('i', 'ix-fill');
    track.append(fill, was);
    const value = el('span', 'ix-value');
    row.append(el('span', 'ix-label', label), track, value);
    if (!STATIC) {
      const minus = button('ix-btn ix-minus', '−', 'Remove a vote: ' + label);
      const plus = button('ix-btn ix-plus', '+', 'Add a vote: ' + label);
      minus.title = plus.title = 'Shift-click: 10 votes';
      minus.addEventListener('click', (e) => vote(id, i, e.shiftKey ? -10 : -1));
      plus.addEventListener('click', (e) => vote(id, i, e.shiftKey ? 10 : 1));
      row.append(minus, plus);
      row.minus = minus;
    }
    node.append(row);
    poll.rows.push({ row, fill, was, value, beforeIndex: beforeOptions.indexOf(label) });
  });
  const foot = el('div', 'ix-foot');
  poll.legend = el('span', 'ix-legend');
  poll.legend.innerHTML = '<span><i class="ix-key-was"></i>Opening poll</span><span><i class="ix-key-now"></i>Now</span>';
  poll.total = el('span', 'ix-total');
  poll.total.setAttribute('aria-live', 'polite');
  foot.append(poll.legend, poll.total);
  if (!STATIC) {
    poll.reset = button('ix-reset', 'Reset', 'Reset this poll');
    poll.reset.addEventListener('click', () => { tallies[id].fill(0); save(id); draw(); });
    foot.append(poll.reset);
  }
  node.append(foot);
  return poll;
});
function vote(id, i, by) {
  tallies[id][i] = Math.max(0, tallies[id][i] + by);
  save(id); draw();
}
function draw() {
  polls.forEach((p) => {
    const now = tallies[p.id], total = sum(now);
    const old = p.before ? tallies[p.before] : null, oldTotal = old ? sum(old) : 0;
    // The opening result stays hidden until the first closing vote, so it cannot steer the new vote.
    const compare = total > 0 && oldTotal > 0;
    p.node.classList.toggle('is-empty', total === 0);
    p.node.classList.toggle('is-compare', compare);
    p.rows.forEach((r, i) => {
      const share = total ? now[i] / total : 0;
      const prior = compare && r.beforeIndex >= 0 ? old[r.beforeIndex] / oldTotal : null;
      r.fill.style.width = share * 100 + '%';
      r.was.style.width = (prior || 0) * 100 + '%';
      r.value.textContent = '';
      if (total) {
        r.value.append(el('b', '', Math.round(share * 100) + '%'));
        r.value.append(el('small', '', prior === null ? String(now[i]) : 'was ' + Math.round(prior * 100) + '%'));
      }
      if (r.row.minus) r.row.minus.disabled = now[i] === 0;
    });
    p.total.textContent = total ? total + (total === 1 ? ' vote' : ' votes') : '';
    if (p.reset) p.reset.disabled = total === 0;
  });
  changed();
}

/* ---------- countdown ---------- */
const ICON = (paths) => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + paths + '</svg>';
const fmt = (sec) => Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
const timers = $all('.ix-timer[data-seconds]').map((node) => {
  const seconds = Math.max(1, parseInt(node.getAttribute('data-seconds'), 10) || 30);
  const t = { node, left: seconds * 1000, last: 0, handle: 0 };
  node.classList.add('pa-interactive');
  node.classList.toggle('is-static', STATIC);
  const main = STATIC ? el('span', 'ix-timer-main') : button('ix-timer-main', '', '');
  main.innerHTML = ICON('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>');
  const face = el('span', 'ix-timer-face', fmt(seconds));
  const word = el('span', 'ix-timer-word', STATIC ? '' : 'Start');
  const bar = el('i', 'ix-timer-bar');
  main.append(face, word, bar);
  node.replaceChildren(main);
  const show = () => {
    const secs = Math.ceil(t.left / 1000);
    const state = t.left <= 0 ? 'done' : t.handle ? 'running' : t.left < seconds * 1000 ? 'paused' : 'ready';
    if (node.dataset.state !== state) node.dataset.state = state;
    face.textContent = state === 'done' ? 'Time' : fmt(secs);
    word.textContent = { done: 'Reset', running: 'Pause', paused: 'Continue', ready: 'Start' }[state];
    bar.style.transform = 'scaleX(' + Math.max(0, t.left / (seconds * 1000)) + ')';
    main.setAttribute('aria-label', 'Countdown ' + fmt(secs) + ', ' + word.textContent);
    if (reset) reset.disabled = state === 'ready';
  };
  const stop = () => { clearInterval(t.handle); t.handle = 0; };
  const beat = () => {
    const now = performance.now();
    t.left -= now - t.last; t.last = now;
    if (t.left <= 0) { t.left = 0; stop(); changed(); }
    show();
  };
  t.reset = () => { stop(); t.left = seconds * 1000; show(); };
  let reset = null;
  if (!STATIC) {
    reset = button('ix-timer-reset', '', 'Reset countdown');
    reset.innerHTML = ICON('<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4.5h4.5"/>');
    reset.addEventListener('click', t.reset);
    node.append(reset);
    main.addEventListener('click', () => {
      if (t.left <= 0) t.reset();
      else if (t.handle) { beat(); stop(); show(); }
      else { t.last = performance.now(); t.handle = setInterval(beat, 200); show(); }
      changed();
    });
    show();
  }
  return t;
});
let slide = -1;
PA.on((name, d) => { // a countdown belongs to its slide: leaving resets it
  if (name !== 'pa:change' || d.index === slide) return;
  slide = d.index;
  timers.forEach((t) => { if (!STATIC && !PA.slides[slide].contains(t.node)) t.reset(); });
});

/* ---------- audience cue ---------- */
const ICONS = {
  vote: '<path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11M11 10.5v-7a1.5 1.5 0 0 1 3 0V11M14 11V5a1.5 1.5 0 0 1 3 0v9.500a6.500 6.500 0 0 1-6.500 6.500c-2.500 0-4-1-5.200-3L3 13.800a1.500 1.500 0 0 1 2.500-1.600L8 15"/>',
  spot: '<circle cx="10.5" cy="10.5" r="6.500"/><path d="M15.500 15.500 21 21"/>',
  predict: '<path d="M12 21v-7M12 14 5 7M12 14l7-7M5 12V7h5M14 7h5v5"/>',
  discuss: '<path d="M3 5h12v8H8l-3 3v-3H3zM18 9h3v8h-2v3l-3-3h-5"/>'
};
$all('.ix-cue').forEach((node) => {
  const kind = node.getAttribute('data-kind');
  if (!ICONS[kind]) { console.error('[ix] unknown cue kind: ' + kind); return; }
  const label = el('span', 'ix-cue-label');
  label.append(...node.childNodes);
  const icon = el('span', 'ix-cue-icon');
  icon.innerHTML = ICON(ICONS[kind]);
  node.append(icon, label);
  const time = node.getAttribute('data-time');
  if (time) node.append(el('span', 'ix-cue-time', time));
});

draw();
window.IX = { tally: (id) => (tallies[id] || []).slice(), vote };
