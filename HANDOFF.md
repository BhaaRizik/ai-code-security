# Continue working on "Security of AI-Generated Code"

State on 31 December 2026: finished and usable. 23 slides, planned for 50 minutes.

## Only present or review
Open `presentation.html` in Chrome or Edge. F = full screen, P = private presenter window with the notes, ? = all controls.
Do not press N on the audience screen: it shows the notes there. Read `presenter-guide.md` first.

## Continue editing
You need Node 20.11 or newer, Claude Code, and Git. The build tool and the `pa-*` agents are in a public GitHub repository, so no invitation is needed.

1. Get the build tool, into your home folder: `git clone https://github.com/BhaaRizik/presentation-architect.git ~/presentation-architect`
2. Install it. macOS: `cd ~/presentation-architect && ./scripts/install.sh`. Windows: see `docs/WINDOWS_SETUP.md` in that repository.
3. Check it: `node ~/presentation-architect/engine/bin/pa.mjs doctor`
4. Open this folder in Claude Code and start with:

   > Read HANDOFF.md, project.json, approvals.md and quality-report.md. We are continuing this presentation. Do not redo the approved storyline or design.

## Working together (two people, one GitHub repository)
Repository: https://github.com/BhaaRizik/ai-code-security (public: everyone can read what you push, so never add passwords, personal data or full copies of papers).
1. Before any change: `git pull --ff-only`. If this fails, stop and explain it to the user.
2. Work one at a time. Tell your partner when you start and when you finish.
3. After the change: build and test (see "After every change"), then commit the source files together with the new `presentation.html` and `presentation.pdf`, and push to `main`. Push only when the user asks.
4. If both people changed something: merge the files in `source/`, then rebuild. Never merge `presentation.html` or the PDF by hand, and never force-push.
5. Commit with the hidden GitHub address (`...@users.noreply.github.com`), not a personal email.

`research/sources/` (full text of the papers and web pages) is not in git, because we may not republish all of it. The "extract" paths in `research/sources.json` point there. To check a fact, open the original from the link in `research/citations.md`.

`previews/` and the test reports in `qa/` (`.json`, `.log`) are not in git. The build creates them.

## Where things are
| What | Where |
|---|---|
| Slides, with the speaker notes in the same file | `source/slides/` |
| Colours, layout, presenter window | `source/styles/` (rules in `DESIGN.md`) |
| Diagrams: change the generator, run it, paste the result into the slide | `source/tools/gen-viz.mjs`, `source/components/` |
| Charts | `source/charts/` |
| Story and approved wording | `storyline.md` |
| Facts, sources and what we may not claim | `research/` |
| Open small points | `qa/repair-list.md` |

Never edit `presentation.html` directly: the next build overwrites it.

## After every change
- Build HTML, PDF and previews: `node ~/presentation-architect/engine/bin/pa.mjs all .`
- Test: `node source/tools/test_controls.mjs . --quick` (without `--quick` it takes more than 10 minutes)

The build always ends with "BLOCKED: keyboard navigation stopped at slide 14". This is a known false alarm: the tool stops after 69 key presses and this deck needs 110.

## Rules we follow
- Every number must be in `research/facts-and-statistics.json` with its source. Never invent or estimate a finding.
- Background sources (NIST, OWASP, CWE) are marked "Background", separate from the five papers.
- An answer must not be visible before the presenter reveals it.

## Changed after the QA report
- Slide 3 (28 December): short explanations of confidentiality, integrity and availability were added.

## Open
- Idea, not decided: add short explanations of terms that are only in the notes: token (6), hard-coded credentials and XXE (8), prepared statement (10), ECB, GCM and IV (11), p > 0.05 (13).
- Presenter names are not on slide 1; see the last section of `presenter-guide.md`.
- Rehearse once with a timer. The timing is calculated, not measured. Safari, Firefox and a projector were not tested.
