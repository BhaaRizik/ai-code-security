# Presenter layer: contract for slide authors
`00-presenter.js` must load first and `01-interactions.js` second (file names sort that way). Name your own scripts `10-…js` and later.

## Slide markup
```html
<section class="slide" id="sqli" data-minutes="2.5" data-cue="ask">   <!-- ask | discuss | vote | demo -->
  …
  <aside class="notes">
    <ol class="cues"><li data-build="0">Set the scene</li><li data-build="1">Reveal the input</li></ol>
    <p>Say …</p>
  </aside>
</section>
```
- `data-minutes` on every slide. The plan is their running sum.
- One `li` per build, 0 to the last. The presenter window shows the current and next cue; it shows the rest of the notes separately.
- Clock: starts on the first forward step. If that step leaves slide 1, the plan is counted from slide 2, so slide 1's minutes are not charged. Shift+T later in the talk restarts it from the current slide. It survives a reload.

## Notes and the presenter window
- N on the audience screen shows the notes there. N in the presenter window never changes the audience screen; it only says that the notes are already visible in that window.
- If notes are open on the audience screen, the presenter window warns; Esc in either window hides them.

## Interactions
```html
<div class="ix-poll" data-poll="opening" data-options="Yes|No|It depends"></div>
<div class="ix-poll" data-poll="closing" data-compare="opening"></div>          <!-- options default to the opening ones -->
<div class="ix-timer" data-seconds="45"></div>
<div class="ix-cue" data-kind="vote" data-time="45 s">Raise your hand</div>     <!-- vote | spot | predict | discuss -->
```
- Leave `ix-poll` and `ix-timer` empty; the script fills them. Do not put `data-anim="stagger"` on them; wrap them if they need an entrance.
- Shift-click on + / − changes the count by 10. Before/after compares shares, and appears with the first closing vote.
- PDF and previews show labels with empty tracks and no controls.

## Rules that keep R (replay), K (pause) and ← exact
1. No inline `style` on a `data-step` element (the engine wipes it). Use classes.
2. In `PA.onEnter` / `PA.onStep`, create all GSAP work synchronously and `return` the timeline. Attributes, classes and existing text you change are restored for you.
3. For anything else a hook does (added nodes, chart `setOption`/`dispatchAction`, timers) call `ctx.undo(() => …)` with the reversal.
4. `onEnter`: animate `from` hidden to the natural CSS state. `onStep`: may move `to` a new state; it is undone on ← and re-applied on jumps and in the PDF (`ctx.final === true`, timeline completed). Do not also apply the final step state in `onEnter`.
5. Drive motion with GSAP, CSS, ECharts, SVG SMIL or `<video>`. `setTimeout` and `requestAnimationFrame` loops cannot be paused or replayed.
6. No endless loops, and give every `data-anim="count"` a `data-count-to`.
7. Custom `PA.registerAnimation` presets end with `clearProps` for what they animate.
8. React to polls or timers with the window event `ix:change`, never with `data-step`.

## Test
`node source/tools/test_controls.mjs <deck-dir|presentation.html> [--slides 3,7] [--quick]`
