# Quality report: Security of AI-Generated Code
25 December 2026 · Presentation Architect engine 1.0.0 · 23 slides, 88 builds · English, left to right · motion profile "subtle" · research mode C (five papers, plus marked background sources)

## Verdict
**8.9 / 10. Deliverable.** There is no open critical or major issue. The score was given before the two larger improvements (M1 and M2 below) were made. Both are now done and tested; the deck was not scored again, so the scores and their deductions below are the earlier ones.

The automatic report `qa/automated-qa.md` still says "BLOCKED: keyboard navigation stopped at slide 14". This is a false alarm. The tool presses the key 69 times (slides × 3), and this deck needs 110 presses. We walked through the deck separately: 110 presses, 111 states, last slide reached, no errors. The score is therefore not capped.

## Scores
| Dimension | Weight | Score | Evidence |
|---|---|---|---|
| Content accuracy | 15% | 9.3 | 76 claims checked against the papers in the content audit; all its corrections found in the final slides and notes. In this round one misleading sentence was found and corrected (slide 8). Studies known only through P1 are marked. |
| Narrative | 15% | 8.7 | The titles tell the story; the opening question returns on 20 and 21. Deduction: the title of slide 13 gives its answer early (M1). |
| Audience fit | 10% | 9.2 | Every term is explained when first used; 7 interactions; expected answers in the notes. |
| Visual design | 15% | 9.0 | One line of input runs through slides 1, 5, 10, 18 and 20; layouts follow the content. Deduction: slide 7 is less tidy than the rest. |
| Typography | 10% | 9.0 | Two type families, titles of at most two lines (three on the polls), no cut or overlapping text. |
| Data visualization | 10% | 8.7 | Axes start at zero, values are labelled, "no significant difference" is not drawn as a trend. Deduction: the "lines of code" drawing on 7 looks like a bar chart. |
| Consistency | 10% | 9.2 | Title, source line and tags are in fixed places. Yellow is always input, red a weakness, blue a check. |
| Readability | 10% | 8.4 | Lowest measured contrast 4.85 : 1. Deduction: 24 px code on 5, 11 and 19 is hard to read from the last row of a large hall. |
| Technical integrity | 5% | 9.0 | 0 errors, 0 external requests, all controls tests passed, PDF valid. Deduction: M2. |

## The five QA areas
### 1. Academic
| Check | Result |
|---|---|
| Numbers on slides match the papers | Passed. All chart and table values were compared with the paper texts in the audit; key values were compared again with `research/facts-and-statistics.json` in this round |
| Quotations are word for word | Passed (content audit) |
| The four rates on slide 7 are not compared | Passed; the slide says so |
| Hypotheses and results are kept apart | Passed (slide 9: "Proposed" and "Measured") |
| Background sources are visibly marked | Passed on all slides that use them |
| Limits of the studies are stated | Passed: sample size, preview version, vendor authors, preprints, p-value meaning |
| References | Passed: 5 primary papers, 6 studies cited through P1, 17 background sources |

### 2. Storytelling
| Check | Result |
|---|---|
| One question from start to end | Passed |
| Concept before evidence, evidence before advice | Passed |
| Balanced conclusion | Passed: three supported points and three open questions |
| Answers stay hidden until revealed | Passed on 2, 5, 11, 14, 16, 19 and 21, builds and source lines. Slide 13 did not pass at first; corrected after scoring (M1) |

### 3. Visual
| Check | Result |
|---|---|
| Every slide viewed at full size, every build viewed | Done: 23 slides, 111 states |
| Cut, overlapping or missing elements | None |
| Animations explain the content | Passed. Eight animations on 5, 10, 11 and 18 were checked frame by frame (64 frames) |
| Density warnings of the tool (5, 11, 17, 22, 23) | Reviewed by eye, accepted: code and tables revealed step by step, and two reference pages |

### 4. Presenter
| Check | Result |
|---|---|
| Notes on every slide, one cue per build | Passed |
| Presenter window: current and next view, clock, planned time, buttons | Passed at five positions. The notes did not follow the builds; corrected after scoring (M2) and checked in all 111 states |
| Notes stay off the audience screen | Passed. N in the presenter window has no effect on the audience |
| R, K, T, Esc, help card | Passed. Esc never opens the overview |
| Polls and timers | Passed: votes counted, opening result compared on slide 21, timer runs to the end |
| Timing | Calculated: 46.0 min at 120 words per minute, 49.4 min at 110, for 50 min planned |

### 5. Technical
| Check | Result |
|---|---|
| Keyboard walk from first to last slide | Passed: 110 presses, 111 states |
| Controls test `source/tools/test_controls.mjs`, full version | Passed on the final build: 1,540 checks, 0 failed |
| Works offline | Passed: one file (1.63 MB), no external request |
| PDF | 23 pages, fonts embedded, differs from the slides by at most 0.04% of the pixels |
| PDF as a handout | Passed. Each page shows question and answer; the reference links are clickable. Page 19 shows the five findings beside the checklist. Interaction pages 2 and 21 are only the question |

## Found and fixed
| Round | Main points |
|---|---|
| 1, coordinator review | Source lines on 5, 11 and 19 named the answer too early · workflow arrow and file position on 18 · empty first builds on 18 and 20 · loose value label on 10 · spacing on 14 |
| 2, content audit | P5 is a conference paper, not only a preprint · counter-evidence added to the notes of 14 and 15 · wording on 7, 8, 11, 13, 14, 15 and 23 · about 460 spoken words cut |
| 3, this review | See the next table |

| Slide | Problem | Correction (checked in the new image) |
|---|---|---|
| 8 | "P4 **also** found cryptography first" suggested that P3 did too; in P3 path traversal and injection is largest | "In P4, cryptography came first in all four languages"; spoken text corrected too |
| 8 | Dots were not explained | "Each dot is one of five models" |
| 3 | "a malicious attempt to cause it": unclear what "it" is | "a malicious attempt to do harm" |
| 17 | Column title "Helps with" did not fit the entries | "Strength" |
| 18 | "dependency scan" ran into the next column | "Code and library scans" |
| 19 | "modes explicit?" was unclear; numbers sat too low in the red markers | "cipher mode set?"; number size corrected |
| 12 | "(Sonar authors)" | "(authors from Sonar)" |
| 20 | The rows of the two columns did not line up | Same row height |
| 11, 13, 15 | A repeated tag and repeated words in the source lines | Removed |
| 13, PDF | In some PDF viewers one legend square was empty | Drawn in a way that both tested viewers show |
| All | The "Paused" sign covered the title | Moved to the bottom left |
| 1, notes | "Good morning" | "Hello" |

## Open points
**M1, slide 13 (done after scoring):** the title is now a question until build 3, then the answer. The chart does not move, and the PDF shows only the answer.
**M2, presenter window (done after scoring):** the notes move to the current build and mark it with a blue line. Checked in all 111 states at 1280 × 800; scrolling by hand still works.

Eight small points and the exact fixes are in `qa/repair-list.md`.

## Known limits
- Tested in Chromium only (the base of Chrome and Edge), on macOS. Firefox, Safari, a real projector and a real clicker were not tested.
- The timing is calculated, not rehearsed. It includes no reserve for long discussions or for questions at the end.
- Perry, Pearce (2022, 2023), Asare, Sandoval, and He & Vechev were read only as paper P1 reports them. Read the originals before you cite them.
- P3 and P4 are preprints. P5 was read in its arXiv version, not the IEEE version.
- The study results describe particular tools and versions at the time of each study, not necessarily the tools of today.
- Several values are our own calculations from tables in the papers. They are marked "Our calculation" on slides 13 and 15.
- The reference links were not opened again in this round.
- The presenter's name is not on slide 1. The last section of `presenter-guide.md` shows how to add it.

## Files
`presentation.html` · `presentation.pdf` · `presenter-guide.md` · `research/` · `source/` · `previews/` · `qa/automated-qa.md` · `qa/content-audit.md` · `qa/timing-check.md` · `qa/repair-list.md`
