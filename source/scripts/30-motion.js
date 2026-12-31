/* Motion hooks (motion-plan.md). Markup decides what is visible after a build; a hook adds only the journey to that state.
 * Rules: scripts/README.md. A tl.set at 0 renders one frame late, so states needed from the first frame use gsap.set or fromTo. */
const PA = window.PA;
const INOUT = 'power2.inOut';

/* hold: a step element whose entrance is done by a hook. type: revealed left to right in character-like steps. */
PA.registerAnimation('hold', () => null);
PA.registerAnimation('type', (el, p, { gsap }) => gsap.timeline().fromTo(el, { clipPath: 'inset(0 100% 0 0)' },
  { clipPath: 'inset(0 0% 0 0)', duration: parseFloat(el.getAttribute('data-dur')) || 1.2, ease: 'steps(14)', clearProps: 'clipPath' }));

/* ---------- helpers ---------- */
/* Box of an element in slide coordinates (1920x1080), independent of the stage scale. */
const at = (slide, el) => {
  const s = slide.getBoundingClientRect(), r = el.getBoundingClientRect(), k = 1920 / s.width;
  return { x: (r.left - s.left) * k, y: (r.top - s.top) * k, w: r.width * k, h: r.height * k };
};
/* data-step-out alone cuts; this fades. */
const exit = (tl, els, t = 0) => tl.fromTo(els, { autoAlpha: 1 }, { autoAlpha: 0, duration: .2, ease: 'power1.in' }, t);
const show = (tl, els, t, d = .25, vars) => tl.from(els, Object.assign({ opacity: 0, duration: d, ease: 'power1.out' }, vars), t);
const gone = (tl, els, t) => tl.to(els, { autoAlpha: 0, duration: .15 }, t);
/* Move a flier. stops: [x, y, start], then [x, y, start, duration] ... */
function fly(tl, el, stops) {
  tl.set(el, { x: stops[0][0], y: stops[0][1], autoAlpha: 1 }, stops[0][2]);
  stops.slice(1).forEach(([x, y, t, d]) => tl.to(el, { x, y, duration: d, ease: INOUT }, t));
}
/* Draw lines together. legs: [share of the length reached, start, duration] ...; from: share that is there at the start. */
function draw(tl, lines, legs, from = 0) {
  lines.forEach((line) => {
    const len = line.getTotalLength();
    legs.forEach(([to, t, d], i) => {
      const end = { strokeDashoffset: len * (1 - to), duration: d, ease: INOUT };
      if (i === 0) tl.fromTo(line, { strokeDasharray: len + ' ' + (len + 2), strokeDashoffset: from ? len * (1 - from) : len + 1 }, end, t); else tl.to(line, end, t);
    });
    const last = legs[legs.length - 1];
    tl.set(line, { strokeDasharray: 'none' }, last[1] + last[2]);
  });
}
/* Keep the look of the build before until t (css: motion.css). */
function wait(tl, gsap, el, t) {
  gsap.set(el, { attr: { 'data-wait': '1' } });
  tl.set(el, { attr: { 'data-wait': '0' } }, t);
}
const hook = (id, builds) => PA.onStep(id, (ctx) => {
  const build = builds[ctx.step];
  if (!build) return undefined;
  const { slide, gsap } = ctx, tl = gsap.timeline();
  build({ tl, gsap, slide, q: (s) => slide.querySelector(s), all: (s) => Array.from(slide.querySelectorAll(s)), box: (s) => at(slide, slide.querySelector(s)) });
  return tl;
});

/* ---------- 1 the code comes from outside ---------- */
hook('opening', {
  1: ({ tl, all }) => draw(tl, all('#opening-trace path'), [[1, .6, 1.7]])
});

/* ---------- 3 the window closes ---------- */
hook('terms', {
  5: ({ tl, q }) => { exit(tl, q('#bld-window-open')); show(tl, q('#bld-window-closed'), 0, .35); }
});

/* ---------- 4 the money moves, then moves back ---------- */
const transfer = (n, dx) => ({ tl, all, q }) => {
  const g = '#inp-move-' + n, coin = q('#inp-coin-' + n);
  show(tl, all(g + ' > rect, ' + g + ' > text'), 0);
  draw(tl, [q(g + ' .vz-draw')], [[1, .1, .9]], 34 / 492); // the coin pulls the line
  tl.fromTo(coin, { autoAlpha: 1, x: 0 }, { x: dx, duration: .9, ease: INOUT }, .1);
  gone(tl, coin, 1);
  show(tl, q(g + ' .vz-head'), .9, .15);
};
hook('function-security', {
  1: transfer(1, 450),
  2: ({ tl, all }) => { // untested inputs spread out from the one tested point
    all('#inp-field circle').forEach((c) => show(tl, c, Math.hypot(c.getAttribute('cx') - 56, c.getAttribute('cy') - 346) * .0016));
  },
  3: transfer(2, -450)
});

/* ---------- 5 out of the folder, stopped at the folder ---------- */
hook('two-versions', {
  2: ({ tl, q, box }) => {
    exit(tl, q('.audience'));
    const chip = box('.entry .chip');
    tl.from(q('.entry'), { x: -(chip.x + chip.w + 20), duration: .8, ease: 'power2.out' }, .2);
  },
  3: ({ tl, q, all }) => {
    const g = '#tree-a-trace ';
    show(tl, q(g + '.vz-eyelet'), .35);
    draw(tl, all(g + '.vz-draw'), [[128 / 308, .55, .6], [1, 1.55, .6]]); // rests at the border: the check says yes
    show(tl, q(g + 'text'), 1.4, .2);
    show(tl, q(g + '.vz-casef'), 2.05, .15);
    show(tl, all(g + '.vz-fill, ' + g + '.vz-cut, ' + g + '.vz-cutf'), 2.2, .2);
  },
  4: ({ tl, q, all }) => {
    const g = '#tree-b-trace ';
    show(tl, all(g + '.vz-ground, ' + g + '.vz-wall'), 0, .3); // the wall stands first
    show(tl, q(g + '.vz-eyelet'), .35);
    draw(tl, all(g + '.vz-draw'), [[1, .55, .6]]);
    show(tl, all(g + '.vz-fill, ' + g + '.vz-cut'), 1.35, .2);
  }
});

/* ---------- 6 one candidate is chosen and written ---------- */
hook('tokens', {
  3: ({ tl, gsap, q, box }) => {
    const f = q('#gen-fly'), a = box('#gen-next .to-chosen'), b = box('#gen-choose .token'), c = box('#gen-line [data-step="3"]:not(.gen-caret)');
    const old = q('#gen-line [data-step-out="3"]'), scale = 48 / 28;
    gsap.set(old, { autoAlpha: 1 }); tl.set(old, { autoAlpha: 0 }, 1.2);
    gsap.set(f, { transformOrigin: '0 0' });
    fly(tl, f, [[a.x, a.y, 0], [b.x, b.y, .05, .5]]);
    tl.to(f, { x: c.x + (c.w - a.w * scale) / 2, y: c.y + (c.h - a.h * scale) / 2, scale, duration: .5, ease: INOUT }, .75);
    const ink = getComputedStyle(q('#gen-line')).color, clear = 'rgba(255,255,255,0)';
    tl.to(f.firstElementChild, { backgroundColor: clear, borderColor: clear, color: ink, duration: .2, ease: 'none' }, 1.05); // the label becomes code
    gone(tl, f, 1.3);
  }
});

/* ---------- 10 the journey of one input ---------- */
hook('sqli', (() => {
  const topLeft = (b) => [b.x, b.y];
  const toDb = ({ box, slide }, el, y) => { const db = box('#sql-db svg'); return [db.x + db.w / 2 - at(slide, el).w / 2, y]; };
  const rows = ({ all }) => all('#sql-table tr.to-hit');
  return {
    1: (c) => {
      const { tl, q, box } = c, f = q('#fly-tom'), g = q('#fly-tom-q');
      const a = topLeft(box('#sql-input [data-step-out="3"] .chip')), b = topLeft(box('#sql-java [data-step="1"] .chip')), s = topLeft(box('#sql-query [data-step="1"] .chip'));
      fly(tl, f, [[...a, 0], [...b, .05, .5], [...s, .7, .5]]); gone(tl, f, 1.25);
      fly(tl, g, [[...s, 1.5], [...toDb(c, g, s[1]), 1.55, .55]]); gone(tl, g, 2.1);
      tl.set(rows(c)[0], { attr: { 'data-hit': 'ok' } }, 2.25);
    },
    3: (c) => {
      exit(c.tl, c.all('.pipe [data-step-out="3"], #sql-sent-tom'));
      c.tl.set(rows(c)[0], { attr: { 'data-hit': '' } }, .2);
    },
    4: (c) => {
      const { tl, gsap, q, box } = c, f = q('#fly-bad');
      const a = topLeft(box('#sql-input [data-step="3"] .chip')), b = topLeft(box('#sql-java [data-step="4"] .chip')), s = topLeft(box('#sql-query [data-step="4"] .chip'));
      wait(tl, gsap, q('#sql-query'), 1.7);
      fly(tl, f, [[...a, 0], [...b, .05, .5], [...s, .7, .6]]);
      tl.to(f.querySelector('.top'), { y: -30, duration: .35, ease: 'power2.out' }, 1.5) // the closed value breaks open
        .to(f.querySelector('.bot'), { y: 30, duration: .35, ease: 'power2.out' }, 1.5);
      gone(tl, f, 2);
      tl.from(q('#sql-sent .leak'), { backgroundColor: 'rgba(251,218,217,0)', color: '#fff', textDecorationColor: 'rgba(190,22,34,0)', duration: .3 }, 2.8);
    },
    5: (c) => {
      const { tl, gsap, q, box } = c, f = q('#fly-bad-q'), s = topLeft(box('#sql-query [data-step="4"] .chip'));
      wait(tl, gsap, q('#sql-db'), .85);
      fly(tl, f, [[...s, 0], [...toDb(c, f, s[1]), .1, .7]]); gone(tl, f, .85);
      rows(c).forEach((r, i) => tl.set(r, { attr: { 'data-hit': 'bad' } }, 1.05 + i * .25));
    },
    7: (c) => {
      exit(c.tl, c.all('#sql-code-unsafe, #sql-sent, #sql-impact, .pipe [data-step-out="7"]'));
      rows(c).forEach((r) => c.tl.set(r, { attr: { 'data-hit': '' } }, .2));
    },
    8: (c) => {
      const { tl, gsap, q, box } = c, f = q('#fly-safe'), cmd = q('#fly-cmd'), val = q('#fly-val');
      const a = topLeft(box('#sql-input [data-step="3"] .chip')), b = topLeft(box('#sql-java [data-step="8"] .chip')), s = topLeft(box('#sql-query [data-step="8"] .chip'));
      const empty = q('#sql-query [data-step-out="8"]');
      gsap.set(empty, { autoAlpha: 1 }); tl.set(empty, { autoAlpha: 0 }, 1.5); // the slot waits for its value
      wait(tl, gsap, q('#sql-query'), 1.6); wait(tl, gsap, q('#sql-db'), 2.35);
      fly(tl, f, [[...a, 0], [...b, .05, .5], [...s, .7, .6]]); gone(tl, f, 1.45);
      const slot = box('#sql-query [data-step="8"] .slot'), out = slot.x + slot.w + 8; // both leave from the edge of the slot, one above the other
      fly(tl, cmd, [[out, s[1] - 40, 1.6], [...toDb(c, cmd, s[1] - 40), 1.9, .45]]);
      fly(tl, val, [[out, s[1] + 12, 1.6], [...toDb(c, val, s[1] + 12), 1.9, .45]]);
      gone(tl, [cmd, val], 2.4);
    },
    9: ({ tl, q, all }) => {
      exit(tl, all('#sql-code-safe, #sql-sent-safe'));
      tl.from(q('#sql-compare').children, { opacity: 0, y: 14, duration: .45, stagger: .45, ease: 'power2.out' }, .2);
    }
  };
})());

/* ---------- 11 equal in, equal out ---------- */
const cells = (tl, els, t) => els.forEach((el, i) => show(tl, el, t + i * .2, .2));
hook('challenge', {
  2: ({ tl, q }) => exit(tl, q('.audience')),
  4: ({ tl, gsap, q, all }) => {
    cells(tl, Array.from(q('#blk-ecb').children), 0);
    const plain = getComputedStyle(q('#blk-ecb b:not(.is-same):not(.blk-mode)'));
    tl.from(all('#blk-ecb .is-same'), { borderColor: plain.borderTopColor, backgroundColor: plain.backgroundColor, textDecorationColor: 'rgba(190,22,34,0)', duration: .3, ease: 'none' }, 2);
  },
  5: ({ tl, q }) => {
    exit(tl, q('#ai-code'));
    cells(tl, Array.from(q('#blk-gcm').children), .6);
  }
});

/* ---------- 16 the question gives way to the data ---------- */
hook('tests-secure', { 2: ({ tl, q }) => exit(tl, q('.audience')) });

/* ---------- 18 stopped, sent back, checked again, passed ---------- */
hook('workflow', {
  4: ({ tl, gsap, q }) => {
    const f = q('#fly-file'), bad = q('#fly-file-bad'), ok = q('#fly-file-ok'), old = q('#flow-file-3'), g = '#flow-return ', far = (k) => parseFloat(f.getAttribute('data-to-' + k)), p = far('check'); // distances from the generator
    gsap.set([bad, ok], { autoAlpha: 0 });
    tl.fromTo(old, { autoAlpha: 1 }, { autoAlpha: 0, duration: .15 }, 0)
      .set(f, { x: 0, autoAlpha: 1 }, .1).to(f, { x: p, duration: .5, ease: INOUT }, .15)
      .set(bad, { autoAlpha: 1 }, .7);
    show(tl, q('#flow-return'), .9);
    draw(tl, [q(g + '.vz-draw')], [[1, .95, .9]]);
    show(tl, q(g + '.vz-head'), 1.75, .15);
    tl.to(f, { x: 0, duration: .8, ease: INOUT }, 1.15)
      .to(bad, { autoAlpha: 0, duration: .2 }, 2.1)
      .to(f, { x: p, duration: .45, ease: INOUT }, 2.4).set(ok, { autoAlpha: 1 }, 2.85).set(f.querySelector('.vz-thin'), { autoAlpha: 0 }, 2.85)
      .to(f, { x: far('end'), duration: .8, ease: INOUT }, 3)
      .set(old, { autoAlpha: 1 }, 3.8).set(f, { autoAlpha: 0 }, 3.8);
  }
});

/* ---------- 19 the decision comes from the list ---------- */
hook('pr', {
  2: ({ tl, gsap, q }) => { exit(tl, q('.audience')); wait(tl, gsap, q('#pr-secret'), .4); },
  5: ({ tl, q }) => {
    tl.fromTo(q('#pr-code'), { autoAlpha: 1 }, { opacity: .15, duration: .2, ease: 'none' }, 0).to(q('#pr-code'), { autoAlpha: 0, duration: .15, ease: 'none' }, .2);
    tl.from(q('#pr-checklist').children, { opacity: 0, y: 18, duration: .5, stagger: .12, ease: 'power2.out' }, .35);
  }
});
