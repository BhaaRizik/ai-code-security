# Repair list after final QA
25 December 2026. M1 and M2 were completed after this list was written; the minor items are open.

## Critical
None. The engine reports one ("Keyboard navigation stopped at slide 14 of 23"); it is a false alarm. The engine presses slides × 3 = 69 keys and the deck needs 110. An independent walk reaches slide 23 with 110 presses. Owner of the engine limit: engine maintainer (press until the state stops changing).

## Major
### DONE · M1 · Slide 13 · the title answers the presenter's question too early
- **Problem:** the presenter asks "Will the bars go down?" at build 1, but the title "No tested prompting method significantly changed how often vulnerabilities appeared" is on screen from build 0. The brief says answers never show before the presenter reveals them, and the storyline calls this slide the turning point. The slide 12 cue also names this title, but only in the presenter window.
- **Evidence:** walk through builds 0 and 1; notes of slide 13, B1 and "Ask".
- **Owner:** pa-engineer (wording: pa-storytelling).
- **Fix:** in `source/slides/13-prompting.html` replace the `h2` with
  `<div class="swap"><h2 data-step-out="3">Does asking for secure code make AI-generated code more secure?</h2><h2 data-step="3">No tested prompting method significantly changed how often vulnerabilities appeared</h2></div>`
  Then update the build 2 and 3 cues, the last cue of slide 12 (it quotes the title) and storyline.md. Check: only the statement is in the PDF, the overview shows one title, the chart does not move at build 3, `test_controls.mjs --slides 12,13` passes.

### DONE · M2 · Presenter window · the notes do not follow the builds
- **Problem:** the notes stay where they are when the build changes. At 1280 × 800 only about two paragraphs fit, so on slides 10 (10 builds), 11, 13 and 19 the presenter must scroll by hand while speaking.
- **Evidence:** presenter window at slide 11 build 2 still shows [B0] and [B1]; `renderPopup()` in `source/scripts/00-presenter.js` only resets the scroll position on a slide change.
- **Owner:** pa-engineer.
- **Fix:** in `renderPopup()`, directly after `box.innerHTML = …`:
  ```js
  const mark = $all('p > b', box).find((b) => b.textContent === '[B' + step + ']');
  if (mark) {
    mark.parentElement.classList.add('pv-now');
    if (box.dataset.step !== PA.index + '.' + step) box.scrollTop += mark.getBoundingClientRect().top - box.getBoundingClientRect().top - 16;
  }
  box.dataset.step = PA.index + '.' + step;
  ```
  Style `.pv-now` in `presenter.css` (brighter text or a side line). Manual scrolling within a build must be kept.
- **Until then:** use a tall presenter window, or scroll with the mouse. The "This build / Next click" cue does follow every click.

## Minor
| # | Slide | Problem | Fix | Owner |
|---|---|---|---|---|
| m1 | 7 | The grey strokes above "0 … 1,000 lines" mean lines of code but look like a bar chart from a distance | Draw them as code lines of a file, or remove them and keep the ruler | pa-visualization |
| m2 | 7 | The two columns do not share baselines (1.5–9.5% and About 2%: 18 px apart; 40% and 0.38–0.62: about 95 px) | Put the four cards in one 2 × 2 grid with shared rows | pa-engineer |
| m3 | 9 | "Model" almost touches the sides of its box | Make the box 100 wide in `gen-viz.mjs`, move the pile 12 px left | pa-visualization |
| m4 | 3 | When the window is closed, the line from "Vulnerability" ends beside the frame, not on it | End the line at x 838, or fade the label to grey at build 5 | pa-visualization |
| m5 | 5, 11, 19 | Code is 24 px. Readable, but the smallest code in the deck; hard from the last row of a large hall | Read the important line aloud (the notes do). For a very large hall, split slide 19 | pa-designer |
| m6 | 23 | B10 is missing from the numbering; a footnote explains it | Renumber B11–B18 to B10–B17 on slides 3, 10, 11, 17, 18, 19, 23 and in research/ | pa-engineer |
| m7 | PDF | No page numbers on the pages | Add a print-only number to `.foot` | pa-engineer |
| m8 | 1 | No presenter name | One line to add; see presenter-guide.md, last section | presenter |

## Reviewed and accepted
Text-density warnings. 5 and 11: the words are code, revealed in 5 and 6 builds. 17: a table at 30 px, revealed by group. 22 and 23: reference pages, not presented. None needs a split.
