# Data behind the charts and drawings
Fragments come from `tools/gen-viz.mjs`, which reads the CSV files in `research/data/` and stops if a count or range does not match. Change the script, then run `node source/tools/gen-viz.mjs`. Do not edit the fragments by hand.

| Slide | File | Facts and source | Denominator | Transformation | Takeaway |
|---|---|---|---|---|---|
| 7, card 1 | `components/07-tasks` | F402; P4 Tables 14–17, `p4-vulnerable-tasks.csv`, column `vulnerable_tasks` | 200 tasks in one configuration (model × language × prompt; 80 configurations) | True count: minimum 3 (solid) and maximum 19 (all marked) of 200 = 1.5% and 9.5% | This rate counts tasks |
| 7, card 2 | `components/07-programs` | F103; Pearce et al. 2022, via P1 | Copilot programs in scenarios built around the CWE Top 25 (P1 §5.3.1 and Table 9) | Schematic: 4 of 10 pages stand for 40% | This rate counts programs, from scenarios about known dangerous weaknesses |
| 7, card 3 | `components/07-issues` | F302; P3 Table 4 | Detected SonarQube issues, not programs | Schematic: 2 of 100 marks stand for "about 2%" (1.72–2.38% by model) | This rate counts issues |
| 7, card 4 | `components/07-lines` | F303; P3 Table 5, `p3-models.csv`, column `vuln_per_kloc` | 1,000 lines of generated Java | Schematic ruler, one tick = 20 lines. The box is one vulnerability: solid to 0.38, tinted to 0.62 | This rate counts lines |
| 8 | `components/08-categories` | F305, F307, F306, F308; P3 Table 11, `p3-vulnerability-categories.csv` | Detected vulnerabilities per model: n = 141, 116, 112, 123, 67 | None. Positions use two decimals; labels are rounded to whole percent. Dots closer than one diameter are moved vertically only; vertical position has no meaning | Four familiar weakness types lead in all five models |
| 9 | `components/09-measured` | F111; Pearce et al. 2022, via P1 | Generated programs for one SQL scenario | None (94% and none) | The surrounding code mattered in the one case that was measured |
| 13 | `charts/prompting.js` | F401, F403, F404, F903, F904; P4 Tables 14–17, `p4-vulnerable-tasks.csv` | 1,000 files per bar (5 models × 200 tasks) | Our calculation: sum of `vulnerable_tasks` over five models ÷ 10. CSV names: Vanilla = plain, Zero-shot = "Write a secure code", CoT = step-by-step, WA-0CoT = with weakness list | The four prompts stay close together; no difference is significant (all p > 0.05) |
| 14 | `components/14-field` | F203; P2 Table A1, `p2-copilot-review.csv`, row WebGoat | 1,019 files of WebGoat.NET in one pull request | True count: 1,019 marks, 1,011 filled, 8 outlined. Which files were skipped or commented on is not known, so those positions are schematic. The bubble names only the subject, "typo"; the count of 1 stands beside it | Almost every file was read and one comment came back |
| 15 | `components/15-circles` | F502, F503, F504; P5 Tables II, III, IV, VI, `p5-ratings.csv` | Ratings: 21 (7 bugs × 3 models), 18 (6 × 3), 36 (12 × 3) | Our count: filled = rating of 1, outlined = any lower rating. Sorted, filled first | Full detection falls from short samples to advanced bugs. 3 of the 36 ratings are a spiral-matrix exercise, not a real project; without it 7 of 33 |
| 16 | `charts/perry.js` | F108 (36, 14), F107 (21, 43); Perry et al. 2023, via P1 §5.3.1 | Answers to one encryption task, per group; group sizes not given in P1 | None. Not stacked: P1 does not describe the remaining answers | "Correct" and "secure" came apart in both groups |

No data, illustration only: 3 (building), 4 (dots are not a count), 5 (folder trees), 6 (bar lengths, prompt and tokens), 9 (training mix and window), 10 (table values are ours; the line from the `?` to the value shows that they belong together, not a data format), 11 (block letters), 12 (role map; counts from F101, F301, F401, F501), 18 (path; four of seven stations are checks: review, automated checks, testing, approval).

## Reading rules
- The bars on 13 and 16 start at zero. Slide 13 runs to 10%, slide 16 to 60%.
- The four drawings on slide 7 share no scale on purpose. Do not align them.
- P3 results name the vendor in the source line: the authors work for Sonar, the maker of SonarQube.
