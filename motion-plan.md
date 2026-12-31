# Motion plan

**Profile: `subtle`** (0.55 s, `power2.out`). Default transition `fade` 0.45 s, `stepAnim: fade`. `source/deck.json` already says this; keep it.
- **Why:** a technical, academic audience must read code while the presenter talks. Movement is reserved for data that travels, is joined, is stopped or is sent back. Everything else fades.
- **Alternative `dynamic`:** rejected. Its 42 px rises and slide pushes on 88 builds would compete with the journeys on 5, 10 and 18.
- **Transitions:** `data-transition="push" data-transition-dur="0.6"` into 3, 6, 8, 12, 17 and 20 (a new part starts). `fade` everywhere else.
- **No morph:** 1 and 20 share the editor window but are not neighbours, and morph only links neighbours. No neighbouring slides share an object of the same shape. Slide 21 repeats 2 exactly instead.
- **Clicks:** 88 builds + 21 slide changes = 109 in 50 minutes, one every 27 s. A click during an animation completes it and moves on.
- **Limits:** 2.5 s per build; up to 4 s only on slide 10 (B1, B4, B8) and slide 18 (B4).

**Keep** means: the fragment and its `viz-*` preset already explain the step. **Change** items are numbered C1–C16 and collected in section 3.

## 1. Rules
1. **State in markup, movement in hooks.** `data-step`, `data-step-out` and `data-focus-at` decide what is visible after build n; a hook adds only the journey. PDF, reduced motion, ← and jumps are then correct.
2. **Fliers.** A travelling object is a separate copy, class `.fly`, hidden in CSS, `aria-hidden="true"`. The hook shows, moves and hides it. The real element fades in at the target when the flier lands. Use one flier per build: changes made to it in one build last into the next.
3. **`data-step-out` cuts instantly.** Soft exits use `exit()` (0.2 s, appendix). This needs C1.
4. **One owner per element.** If a hook animates a step element or its children, set `data-anim="hold"`. A child-animating preset such as `viz-flow` on the same build as a hook leaves dash values behind on ← (seen in the test).
5. **SVG traps, confirmed in the browser.** No `grow-x` / `grow-y` on SVG shapes: they leave the baseline while moving. No `transform` attribute on an SVG element that has `data-step` or `data-anim`: with a moving preset it is deleted and the drawing jumps to 0,0. Position an outer `<g>`.
6. `data-focus-at` lists every build in which the state holds, up to the last, or the PDF loses it.
7. No overshoot, no endless loop, fixed chart axes.
8. **Reduced motion:** the runtime switches to `none` and shows each end state. Every journey ends in a label, mark or value, so nothing is lost.

## 2. Slides
"Final" is what the PDF shows. Slides without a "Final" line show everything that was revealed.

### 1 `opening`
- **B1 change (C2):** the prompt is typed (0.6 s, `type`). Then the input line enters from the left edge and folds into code lines (1.7 s): this code comes from outside. Casing and yellow line must draw together; the engine's `draw` staggers them.
- **B2:** "Compiles", then "Tests pass" 0.25 s later (`data-delay`). **B3:** "Secure?" fades in as an outline, no pulse.

### 2 `poll`, 21 `poll-closing`
- **2 B1, 21 B1:** plain fade on a wrapper, never on `.ix-poll`. **21 B2:** the final question fades in. The comparison is drawn by `ix-poll`, not by a build.
- **Final:** question and empty tracks; on 21 also the final question.

### 3 `terms`
- **B1–B4 keep.** **B5 change (C3):** the open window fades out while the closed one fades in, so the window closes instead of being swapped.
- **Final:** closed window, threat, attack, all labels.

### 4 `function-security`
- **B1 change (C4):** a neutral coin (r 14) travels with the arrow, x 190 → 640, y 64 (0.9 s). Tested point and badge as they are.
- **B2 change (C5):** the field **grows out of the tested point**. Dots fade in as a ring spreading from (56, 346), delay = distance × 0.0016 s, 1.7 s in total. The point keeps its size: the test stays small, the untested space becomes visible.
- **B3 change (C4):** the second coin travels back, x 640 → 190, y 142, at the same speed. Only the direction differs: **the money reverses**.
- **B4 keep.** **Final:** both arrows, full field, one tested and two untested points, both questions. No coins.

### 5 `two-versions`
- **B1 keep.** **B2:** cue exits, the input tag enters from the left edge (`fade-right`), `name` lights up in both sheets at once.
- **B3 change (C6), leaving:** the path draws from x 270 to the folder border at x 398 and rests there for 0.3 s: the check says yes. Then `../` appears and it continues to `db.properties` at x 578, followed by arrow head and weakness mark (2.4 s). In the fragment it crosses the border without a pause, so the failed check is not visible.
- **B4 change (C6), stopped:** the wall stands first. The path draws to x 384 and stops without rebound; the check mark follows 0.2 s later (1.6 s). In the fragment the check mark is there before the path arrives.
- **B5:** fade.
- **Final:** both sheets with marked lines, both trees, both captions, the input tag, the name of the weakness. Cue and timer are gone. The page shows question and answer.

### 6 `tokens`
- **B1, B2 keep.** **B3 change (C7):** a copy of the chosen token flies from the candidate list to "Choose one" (0.5 s), rests 0.2 s, then flies down into the code line (0.5 s).
- **B4 keep:** the way back draws exactly twice; `(` joins at 0.9 s and `)` at 1.9 s (2.4 s, one click). It must not become a loop. **B5 keep.**

### 7 `rates`
- **B1–B3:** plain fades; no counters, no growing marks, because these numbers must not look comparable. **B4:** all four denominators are highlighted at once, then the footer line.

### 8 `categories`
- **B1–B4 keep** (`viz-row`, fixed 0–40% axis). **B5:** callouts 0.3 s apart.

### 9 `causes`
- **B1, B2:** fade only. Do not draw the lines: a proposed cause must not look like a demonstrated process. **B3 keep.**

### 10 `sqli` (showpiece)
**Comparison with `10-sqli.html`**

| B | Fragment today | Decision |
|---|---|---|
| 0 | Pipeline, `tom`, table | keep |
| 1 | `tom` slides in at Java and SQL at almost the same time; row 1 is marked before the query leaves | **C8** one chip travels, row 1 is marked on arrival |
| 2 | Code fades in | keep |
| 3 | Crafted input fades in, old values cut | **C9** typed in 14 steps, old values fade out first |
| 4 | Joined text slides in | **C10** the chip travels, breaks open and becomes command text |
| 5 | Rows are marked before the query arrives | **C8** query runs to the database, then row after row |
| 6 | Impact fades in | keep |
| 7 | Code is cut and replaced | **C9** soft swap in place |
| 8 | Slot slides in | **C11** closed chip settles in the slot, then command and value run in parallel |
| 9 | Comparison appears as one block | **C12** two rows one after another, each with label and result |

**Positions** (measured, top left corner, canvas 1920×1080; the hook reads them live, so small layout changes are safe)

| Element | x, y (w × h) |
|---|---|
| Pipeline line; stations | y 293; x 88, 489, 838, 1274, 1553 |
| Chip at Input / Java (untrusted input) | 88, 210 / 489, 210 (92 or 245 × 48) |
| Text at SQL (program text) | 838, 216 (92 or 245 × 42) |
| Slot at SQL (checked); chip inside | 838, 195; 850, 198 |
| Database; Result label | 1274, 192 (62 × 66); 1553, 210 |
| Code sheet; assembled query | 88, 393 (1284 × 232, safe 270); 88, 793 (1284 × 69), risky part x 982–1152 |
| Table; impact; comparison | 1412, 393 (420 × 215); 1412, 626; 88, 393 (1284 × 381) |

**Storyboard** (seconds after the click)

| B | Action | Audience understands |
|---|---|---|
| 1 (2.9) | 0.05–0.55 chip `tom` 88 → 489 · 0.7–1.2 → 838, becomes `'tom'` · 1.55–2.1 a copy runs into the database · 2.25 row 1 marked · 2.6 "1 row" | Input goes through every layer |
| 2 (0.55) | Code fades in, joining line marked | This line does the joining |
| 3 (1.2) | 0–0.2 old values and marks fade out · 0–1.2 `tom' or '1'='1` is typed | Same field, different text |
| 4 (3.1) | 0.05–1.3 closed chip travels to SQL · 1.55–2.0 **its halves part by 30 px up and down and fade** · 1.7 the same characters stand there as program text · 2.1–2.8 assembled query revealed left to right · 2.8–3.1 the quote and the added condition get the weakness mark | Data has turned into command |
| 5 (2.2) | 0.1–0.8 text runs into the database · 1.05, 1.3, 1.55 rows marked one by one · 1.9 "All rows" | The condition is true for each row |
| 6 (0.55) | Impact fades in | |
| 7 (0.8) | 0–0.2 unsafe code, query, impact, marks fade out · safe code fades in at the same place · empty `?` slot at SQL | Only the code changed, the input stayed |
| 8 (2.9) | 0.05–1.3 same route and speed as B4 · 1.3 the chip settles in the slot and **does not open** · 1.75–2.35 "command" and "value" run to the database on two tracks · 2.6 "No rows" | Two things arrive, not one text |
| 9 (1.1) | Code fades out · 0.2 "Joined text" · 0.65 "Separate value" | |

**Final (PDF): the unsafe/safe comparison.** Pipeline in its safe state, unsafe query with the marked part, safe query with `?` and the closed value, unmarked table. Code sheets, assembled query, impact and "All rows" have disappeared by then. So each comparison row needs its own label and result, in approved copy: "Input is joined to the command · All rows" and "Input is sent separately, as a value · No rows". Without them the page shows two queries and no consequence.

### 11 `challenge` (section needs `data-steps="6"`)
- **B0 change (C13):** the code enters line by line, 0.12 s apart, to guide the first reading. No line is emphasised.
- **B1–B3:** fades; the weakness mark on line 3 stays through B4 (`2,3,4`).
- **B4 change (C13):** A B A A, arrow, then x y x x one by one (0.2 s apart). Only then are the three x marked together: equal in, equal out (2.2 s).
- **B5 change (C13):** the AI code fades out and the fix fades in at the same place; then the GCM row builds at the same rhythm, ending in four different blocks (2.4 s).
- **B6:** the two IV lines get the checked mark (`6`); the mode line keeps it (`5,6`).
- **Final:** the fix with three marked lines, both explanation sentences, ECB row above GCM row. The AI code is gone, so "Line 3: the cipher mode is missing" would seem to describe the fix. The caption should begin with "In the AI version".

### 12 `papers`
- **B1, B2 keep.**

### 13 `prompting`
- **B0, B1 keep.** **B2 change (C14):** the three other bars of a language grow at the same moment. The 260 ms steps between prompt types read as a rising series, which would suggest a worsening. Grey bars stay at full strength; no arrows, no difference labels.
- **B3, B4:** fades; the bars do not move again.

### 14 `coverage`
- **B1 keep** (`viz-sweep`), and let the number count with it: `data-anim="count" data-count-to="1011" data-dur=".95"`. **B2 keep**, with `data-delay=".3"`: a short rest, then one single comment.
- **B3–B5:** fades; the cue leaves before the quotation.

### 15 `scale`
- **B1–B3 keep** (same rhythm in all rows). **B4:** fade.

### 16 `tests-secure`
- **B0 change (C15):** nothing may move. Today the title grows by itself for 0.6 s when the slide opens (measured).
- **B1:** fade. **B2 change (C15):** the question moves up from (translateY 150 px, scale 1.3) to its title position in 0.6 s; the bars start growing 0.5 s after the click, so the eye follows one thing at a time. **B3 keep. B4, B5:** fades.
- **Final:** question as title, both pairs, open question, answer. Cue and timer are gone.

### 17 `measures`
- **B1–B4:** rows fade in 0.12 s apart, opacity only. Earlier rows are not dimmed, because the audience compares them.

### 18 `workflow`
- **B1–B3 keep** (`viz-travel`).
- **B4 change (C16):** in the fragment a marked file goes back and stays there; the storyline says it then passes. A new flier `#fly-file` makes the whole trip (3.8 s, station pitch 249.14):

| t | Action |
|---|---|
| 0–0.65 | The delivered file fades out; a new file moves from station 3 (x 594) to 4 (x 843) |
| 0.7 | **Stopped:** the weakness mark appears, the file rests 0.45 s |
| 0.9–1.85 | The return arrow draws; label "Problem found: fix and check again" |
| 1.15–1.95 | The file goes back to station 3 |
| 2.1–2.3 | The mark disappears: corrected |
| 2.4–2.85 | To station 4 **again**, now with the check mark |
| 3.0–3.8 | On to station 7 (x 1591) |

- **Final:** seven stations, return arrow with label, checked file at Production.

### 19 `pr`
- **B1:** fade, nothing emphasised. **B2:** marker 1, then marker 2 after 0.4 s. **B3:** marker 3 alone, and its line gets no red fill: something is missing there, not wrong. **B4:** marker 4, then marker 5 after 0.4 s.
- **B5 change (C3):** the code dims to 15% and fades out (0.35 s) while the PR header stays. Six checklist rows rise 18 px, 0.12 s apart. "Request changes" follows at 1.5 s: the decision comes from the list (2.1 s).
- **Final:** PR header with both badges and the six questions. Code and markers are not in the PDF; the findings are in the notes. Intended: the checklist is what people keep.

### 20 `conclusion`
- **B1, B2:** three points each, 0.15 s apart. **B3:** "Checked by", then review, scan, tests, approval, 0.25 s apart. The window and its code line stand still from B0.

### 22 `references`
- No motion.

## 3. Changes
**Who:** E = needed in markup, CSS or data while the slides are assembled. M = hook, written in the motion pass.

| # | Slide | Change | Who |
|---|---|---|---|
| C1 | all | `styles/viz.css` line 2: limit the `!important` rule to `.pa-stage-clone` (appendix). As it stands, no soft exit is possible on the audience screen | E |
| C2 | 1 | `type` on the prompt; `hold` on the trace group | E, M |
| C3 | 3, 19 | `hold` on `#bld-window-closed` and on `.checklist` | E, M |
| C4 | 4 | `<g class="fly" id="inp-coin-1"><circle cx="190" cy="64" r="14"/></g>`, `#inp-coin-2` at 640, 142, each placed inside its arrow group before the label's background, so the coin passes behind "amount = …"; `hold` on `#inp-move-1`, `#inp-move-2` | E, M |
| C5 | 4 | `hold` on `#inp-field` | E, M |
| C6 | 5 | `hold` on `#tree-a-trace`, `#tree-b-trace` | E, M |
| C7 | 6 | Flier `#gen-fly` with a copy of the token; landing delays 0.5 and 1.2 s | E, M |
| C8 | 10 | Fliers; `fade` + landing delays instead of `viz-arrive`; rows `class="to-hit"` without `data-focus-at`, marked by the hook through `data-hit` | E, M |
| C9 | 10 | `type` on the crafted input; exits | E, M |
| C10, C11 | 10 | Flier `#fly-bad` in two halves; separate flier `#fly-safe` for B8 | E, M |
| C12 | 10 | Label and result in each comparison row; `hold` on `#sql-compare` | E, M |
| C13 | 11 | `.lines` of the AI code: `data-anim="stagger" data-stagger-anim="fade" data-stagger=".12"`; `hold` on `#blk-ecb`, `#blk-gcm`; "In the AI version" in the caption | E, M |
| C14 | 13 | `charts/prompting.js`: remove `(i - 1) * 260` from `animationDelay` | E |
| C15 | 16 | `styles/theme.css`: move the `transition` from `.question` to `.slide[data-current-step="2"] .question`. `charts/perry.js`: +500 ms `animationDelay` for the first pair when not `final` | E |
| C16 | 18 | Remove `#flow-file-back`, add `#fly-file` (appendix), `hold` on `#flow-return` | E, M |

Fragments are generated: change `tools/gen-viz.mjs`, not the output. An element with `hold` but no hook yet simply appears, so the deck stays complete between the two passes.

## 4. Tested and not tested
A prototype outside the project used the real fragments, theme and presenter layer.
- **Slide 10 (B1–B9) and slide 18 (B4):** `test_controls.mjs` passes in full for replay, pause, next while paused, back, jumps, presenter window, print and final. Slide 10 also ends correctly with `?motion=none`.
- **Not built yet:** hooks for 1, 3, 4, 5, 6, 11 and 19, the 16 fix (C15) and the comparison labels (C12).
- **After implementation:** `pa build`, `pa qa`, `node source/tools/test_controls.mjs . --slides 1,3,4,5,6,10,11,16,18,19`; compare every PDF page with "Final"; replay and pause slide 10 B4 by hand.

## 5. As implemented
`source/scripts/30-motion.js` and `source/styles/motion.css` are the current version; the appendix is the earlier prototype. Changes made after watching the frames:
- **4:** result labels wait until the coin has arrived (1.0 s, badge 1.35 s); the coin pulls the line.
- **5:** the input tag travels in from the slide edge (B2); the captions follow the path (2.2 s, 1.5 s).
- **10:** the line after "SQL query" and "Database" changes only on arrival (`data-wait`); the halves of the chip part first, then fade; "command" and "value" leave from the edge of the slot.
- **16:** the chart fades in at 0.5 s, bars at 0.7 s, so its axis title never meets the moving question.
- **19:** the password line is marked together with marker 2.

QA round 1:
- **18:** line and marks stand from build 0, labels fade in with their build. Files sit centred on the marks, 20 px higher. Both ends of the return arrow stand on their marks, so at rest the file covers the arrow end. The hook reads its distances from `#fly-file` (`data-to-check` 249.14, `data-to-end` 984.57); positions in the tables above are the old ones.
- **10:** the value hangs under its `?` with a yellow connector (B8, B9). It fades in with the query; the hook is unchanged.
- **20:** both headings stand from build 0; B1 and B2 bring the points.
- **5, 11, 14, 19:** sources that name an answer fade in with the build that gives it.

## Appendix: tested code
CSS, including C1:
```css
.pa-stage-clone .pa-gone, .pa-stage-clone .pa-gone [data-step] { visibility: hidden !important; }
.pa-stage-clone .pa-final [data-step-out], .pa-stage-clone .pa-final [data-step-out] [data-step] { visibility: hidden !important; }
.fly { visibility: hidden; } div.fly { position: absolute; left: 0; top: 0; z-index: 3; pointer-events: none; width: max-content; }
#fly-bad .half { display: flex; } #fly-bad .top { clip-path: inset(0 0 50% 0); } #fly-bad .bot { position: absolute; inset: 0; clip-path: inset(50% 0 0 0); }
.fly .chip { font-size: 24px; padding-inline: 10px 12px; gap: 9px; }
.data tr.to-hit[data-hit="ok"] td { font-weight: 700; background: var(--c-program-soft); }
.data tr.to-hit[data-hit="bad"] td { font-weight: 700; background: var(--c-weak-soft); }
```
Markup. The slide 10 fliers are direct children of the section; `#fly-file` sits in `#viz-files`.
```html
<div class="fly" id="fly-tom" aria-hidden="true"><span class="chip">tom</span></div>
<div class="fly" id="fly-tom-q" aria-hidden="true"><span class="chip is-joined"><span>'tom'</span></span></div>
<div class="fly" id="fly-bad" aria-hidden="true"><span class="chip half top">tom' or '1'='1</span><span class="chip half bot">tom' or '1'='1</span></div>
<div class="fly" id="fly-bad-q" aria-hidden="true"><span class="chip is-joined"><span>'tom' or '1'='1'</span></span></div>
<div class="fly" id="fly-safe" aria-hidden="true"><span class="chip">tom' or '1'='1</span></div>
<div class="fly" id="fly-cmd" aria-hidden="true"><span class="chip is-joined"><span>command</span></span></div>
<div class="fly" id="fly-val" aria-hidden="true"><span class="chip">value</span></div>
<g class="fly" id="fly-file"><path d="M564.29 146h42l18 18v58h-60z" class="vz-paper"/><path d="M577 178h30m-30 14h34m-34 14h22" class="vz-thin"/>
<g class="is-weak" id="fly-file-bad"><path d="M594.29 178.76l19.04 32.3h-38.08z" class="vz-fill"/></g><g class="is-checked" id="fly-file-ok"><rect x="578.29" y="174" width="32" height="32" class="vz-fill"/><path d="M584.7 190.64l7.04 7.04l12.16 -14.72" class="vz-cut"/></g></g>
```
Slide 10 landing delays (`data-anim="fade" data-dur=".25" data-delay="…"`): Java B1, B4, B8 0.5; SQL B1 1.2, B4 1.7, B7 0.4, B8 1.3; Result B1 2.6, B5 1.9, B8 2.6. `#sql-sent`: `reveal`, 0.7 s at 2.1. `#sql-code-safe`: 0.25.

`scripts/30-motion.js`:
```js
const PA = window.PA;
PA.registerAnimation('hold', () => null);                       // step element whose entrance is done by a hook
PA.registerAnimation('type', (el, p, { gsap }) => gsap.timeline().fromTo(el, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'steps(14)', clearProps: 'clipPath' }));
/* Slide coordinates of an element's top left corner, independent of stage scale. */
const at = (slide, el) => { const s = slide.getBoundingClientRect(), r = el.getBoundingClientRect(), k = 1920 / s.width; return { x: (r.left - s.left) * k, y: (r.top - s.top) * k, w: r.width * k, h: r.height * k }; };
const exit = (tl, els, t = 0) => tl.fromTo(els, { autoAlpha: 1 }, { autoAlpha: 0, duration: .2, ease: 'power1.in' }, t);   // data-step-out alone cuts
function fly(tl, el, stops) { // stops: [x, y, start, duration]
  tl.set(el, { x: stops[0][0], y: stops[0][1], autoAlpha: 1 }, stops[0][2]);
  stops.slice(1).forEach(([x, y, t, d]) => tl.to(el, { x, y, duration: d, ease: 'power2.inOut' }, t));
  return tl;
}
const gone = (tl, el, t) => tl.to(el, { autoAlpha: 0, duration: .15 }, t);
PA.onStep('sqli', ({ slide, step, gsap }) => {
  const q = (s) => slide.querySelector(s), tl = gsap.timeline();
  const P = (sel) => { const a = at(slide, q(sel)); return [a.x, a.y]; };
  const db = at(slide, q('#sql-db svg')), rows = slide.querySelectorAll('#sql-table tr.to-hit');
  const toDb = (el, y) => [db.x + db.w / 2 - at(slide, el).w / 2, y];
  if (step === 1) {
    const a = P('#sql-input [data-step-out="3"] .chip'), b = P('#sql-java [data-step="1"] .chip'), c = P('#sql-query [data-step="1"] .chip');
    fly(tl, q('#fly-tom'), [[...a, 0], [...b, .05, .5], [...c, .7, .5]]); gone(tl, q('#fly-tom'), 1.25);
    fly(tl, q('#fly-tom-q'), [[...c, 1.5], [...toDb(q('#fly-tom-q'), c[1]), 1.55, .55]]); gone(tl, q('#fly-tom-q'), 2.1);
    tl.set(rows[0], { attr: { 'data-hit': 'ok' } }, 2.25);
  } else if (step === 3) {
    exit(tl, slide.querySelectorAll('#sql-input [data-step-out="3"], #sql-java [data-step-out="3"], #sql-query [data-step-out="3"], #sql-result [data-step-out="3"]'));
    tl.set(rows[0], { attr: { 'data-hit': '' } }, .2);
  } else if (step === 4) {
    const a = P('#sql-input [data-step="3"] .chip'), b = P('#sql-java [data-step="4"] .chip'), c = P('#sql-query [data-step="4"] .chip'), f = q('#fly-bad');
    fly(tl, f, [[...a, 0], [...b, .05, .5], [...c, .7, .6]]);
    tl.to(f.querySelector('.top'), { y: -30, opacity: 0, duration: .45, ease: 'power2.out' }, 1.55).to(f.querySelector('.bot'), { y: 30, opacity: 0, duration: .45, ease: 'power2.out' }, 1.55); gone(tl, f, 2);
    tl.from(q('#sql-sent .leak'), { backgroundColor: 'rgba(251,218,217,0)', color: '#fff', textDecorationColor: 'transparent', duration: .3 }, 2.8);
  } else if (step === 5) {
    const c = P('#sql-query [data-step="4"] .chip'), f = q('#fly-bad-q');
    fly(tl, f, [[...c, 0], [...toDb(f, c[1]), .1, .7]]); gone(tl, f, .85);
    rows.forEach((r, i) => tl.set(r, { attr: { 'data-hit': 'bad' } }, 1.05 + i * .25));
  } else if (step === 7) {
    exit(tl, [q('#sql-code-unsafe'), q('#sql-sent'), q('#sql-impact'), ...slide.querySelectorAll('.pipe [data-step-out="7"]')]);
    rows.forEach((r) => tl.set(r, { attr: { 'data-hit': '' } }, .2));
  } else if (step === 8) {
    const a = P('#sql-input [data-step="3"] .chip'), b = P('#sql-java [data-step="8"] .chip'), c = P('#sql-query [data-step="8"] .chip');
    fly(tl, q('#fly-safe'), [[...a, 0], [...b, .05, .5], [...c, .7, .6]]); gone(tl, q('#fly-safe'), 1.45);
    fly(tl, q('#fly-cmd'), [[c[0], c[1] - 40, 1.7], [...toDb(q('#fly-cmd'), c[1] - 40), 1.75, .6]]);
    fly(tl, q('#fly-val'), [[c[0], c[1] + 12, 1.7], [...toDb(q('#fly-val'), c[1] + 12), 1.75, .6]]);
    gone(tl, [q('#fly-cmd'), q('#fly-val')], 2.35);
  } else if (step === 9) {
    exit(tl, q('#sql-code-safe'));
    tl.from(q('#sql-compare').children, { opacity: 0, y: 14, duration: .45, stagger: .45, ease: 'power2.out' }, .2);
  }
  return tl;
});
PA.onStep('workflow', ({ slide, step, gsap }) => {
  if (step !== 4) return undefined;
  const q = (s) => slide.querySelector(s), tl = gsap.timeline(), f = q('#fly-file'), p = 249.14, line = q('#flow-return .vz-draw'), len = line.getTotalLength(), E = 'power2.inOut';
  tl.fromTo(q('#flow-file-3'), { autoAlpha: 1 }, { autoAlpha: 0, duration: .15 }, 0)
    .set([q('#fly-file-bad'), q('#fly-file-ok')], { autoAlpha: 0 }, 0)
    .set(f, { x: 0, autoAlpha: 1 }, .1).to(f, { x: p, duration: .5, ease: E }, .15)
    .set(q('#fly-file-bad'), { autoAlpha: 1 }, .7)
    .from(q('#flow-return'), { opacity: 0, duration: .25 }, .9)
    .fromTo(line, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: .9, ease: E }, .95)
    .set(line, { strokeDasharray: 'none' }, 1.85)
    .to(f, { x: 0, duration: .8, ease: E }, 1.15)
    .to(q('#fly-file-bad'), { autoAlpha: 0, duration: .2 }, 2.1)
    .to(f, { x: p, duration: .45, ease: E }, 2.4).set(q('#fly-file-ok'), { autoAlpha: 1 }, 2.85)
    .to(f, { x: p * 4, duration: .8, ease: E }, 3)
    .set(q('#flow-file-3'), { autoAlpha: 1 }, 3.8).set(f, { autoAlpha: 0 }, 3.8);
  return tl;
});
```
