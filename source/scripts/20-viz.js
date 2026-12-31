/* Animation presets for the diagram fragments (tools/gen-viz.mjs). Use as data-anim="viz-…" on a data-step element.
 * Every preset starts from hidden and ends in the authored CSS state with its inline styles cleared, so R, K and the back key stay exact. */
const PA = window.PA;
const all = (el, q) => Array.from(el.querySelectorAll(q));

/* viz-row: a range bar grows from its left end, then its dots, then its labels. */
PA.registerAnimation('viz-row', (el, p, { gsap }) => {
  const t = gsap.timeline();
  const bands = all(el, '.vz-band'), dots = all(el, '.vz-dot'), values = all(el, '.vz-val');
  if (values.length) t.from(values, { opacity: 0, duration: p.dur, ease: 'power1.out', clearProps: 'opacity' }, 0);
  if (bands.length) t.from(bands, { scaleX: 0, transformOrigin: '0% 50%', duration: p.dur * 1.3, ease: 'power2.out', stagger: .08, clearProps: 'transform,transformOrigin' }, .1);
  if (dots.length) t.from(dots, { opacity: 0, duration: p.dur * .6, ease: 'none', stagger: .09, clearProps: 'opacity' }, p.dur * .8);
  return t;
});

/* viz-flow: the group fades in, .vz-draw paths draw along their direction, arrow heads follow. */
PA.registerAnimation('viz-flow', (el, p, { gsap }) => {
  const t = gsap.timeline();
  const lines = all(el, '.vz-draw'), heads = all(el, '.vz-head, .vz-casef');
  t.from(el, { opacity: 0, duration: p.dur * .5, ease: 'none', clearProps: 'opacity' }, 0);
  lines.forEach((s) => {
    const len = s.getTotalLength();
    t.fromTo(s, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: p.dur * 1.6, ease: 'power2.inOut', clearProps: 'strokeDasharray,strokeDashoffset' }, 0);
  });
  if (heads.length) t.from(heads, { opacity: 0, duration: p.dur * .4, ease: 'none', clearProps: 'opacity' }, p.dur * 1.2);
  return t;
});

/* viz-sweep: rows of file marks fill one after another. */
PA.registerAnimation('viz-sweep', (el, p, { gsap }) =>
  gsap.timeline().from(all(el, '.fld-row'), { opacity: 0, duration: .3, ease: 'none', stagger: .085, clearProps: 'opacity' }, 0));

/* viz-travel: starts data-from-x / data-from-y away and moves to its authored place. */
PA.registerAnimation('viz-travel', (el, p, { gsap }) => {
  const by = (k) => parseFloat(el.getAttribute('data-from-' + k)) || 0;
  return gsap.timeline().from(el, { x: by('x'), y: by('y'), duration: Math.max(1.1, p.dur * 2.4), ease: 'power2.inOut', clearProps: 'transform' }, 0);
});

/* viz-lap: the way back is drawn from right to left, twice. */
PA.registerAnimation('viz-lap', (el, p, { gsap }) =>
  gsap.timeline().fromTo(el, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .8, ease: 'power1.inOut', repeat: 1, repeatDelay: .2, clearProps: 'clipPath' }, 0));

/* viz-arrive: a value slides in along the pipe from the station before. */
PA.registerAnimation('viz-arrive', (el, p, { gsap }) =>
  gsap.timeline().from(el, { opacity: 0, x: -120, duration: p.dur * 1.5, ease: 'power2.out', clearProps: 'transform,opacity' }, 0));
