# Presenter guide: Security of AI-Generated Code
50 minutes · 23 slides · 88 builds · 7 interactions. Everything runs offline from one file.

## Start
1. Open `presentation.html` in Chrome or Edge (double-click). Keep `presentation.pdf` as a backup.
2. **Two screens:** set the displays to *extend*, not mirror. Drag the deck to the projector and press **F** there. Press **P**: the presenter window opens. Move it to your laptop. If nothing opens, allow pop-ups for this file and press P again.
3. **One screen:** press F and keep this guide beside you. N would show the notes to the audience.
4. Click once in the window you will control. Keys work in both windows; a clicker sends the same keys.
5. The clock starts with your first click on slide 1. Before the talk press **Home**, then **Shift+T** to set it to zero, and reset both polls (Reset on slides 2 and 21).

In the presenter window, "This build" shows what to do now and what the next click shows. In the text, **[B2]** means: say this after build 2.

## Keys
| Key | Action | Key | Action |
|---|---|---|---|
| → Space PgDn | Next build or slide | P | Presenter window |
| ← PgUp | Back | O | Overview |
| R | Replay this build | B / W | Black / white screen |
| K | Pause / continue the animation | F | Full screen |
| T · Shift+T | Show / reset the talk timer | number, Enter | Go to that slide |
| N | Notes on the audience screen (no effect from the presenter window) | Esc · ? | Close / leave full screen · help |

## Timeline
| # | Slide | Min | Clock at end | # | Slide | Min | Clock at end |
|---|---|---|---|---|---|---|---|
| 1 | Opening question | 2.0 | 2:00 | 13 | Prompting result | 2.5 | 33:00 |
| 2 | **Opening poll** | 2.5 | 4:30 | 14 | **Research discussion** | 2.5 | 35:30 |
| 3 | Security terms | 3.0 | 7:30 | 15 | AI review by scale | 1.5 | 37:00 |
| 4 | Function and security | 2.5 | 10:00 | 16 | **Critical question** | 2.5 | 39:30 |
| 5 | **Two versions** | 2.5 | 12:30 | 17 | Measures and limits | 2.0 | 41:30 |
| 6 | How AI writes code | 2.5 | 15:00 | 18 | Workflow | 1.5 | 43:00 |
| 7 | Rates and denominators | 2.5 | 17:30 | 19 | **Pull request** | 3.5 | 46:30 |
| 8 | Categories | 2.0 | 19:30 | 20 | Conclusion | 1.5 | 48:00 |
| 9 | Proposed explanations | 2.0 | 21:30 | 21 | **Closing poll** | 1.5 | 49:30 |
| 10 | SQL injection demo | 4.0 | 25:30 | 22 | References: primary papers | 0.25 | 49:45 |
| 11 | **Code challenge** | 3.5 | 29:00 | 23 | References: other sources | 0.25 | 50:00 |
| 12 | Research map | 1.5 | 30:30 | | Questions come after minute 50 | | |

## The seven interactions
Timers never start alone: click **Start**. They do not block the next click. All answers stay hidden until you click.

| Slide | Do this | Expect |
|---|---|---|
| 2 Poll, 45 s | B1, ask for hands, click + (Shift-click adds 10). Hear two reasons. Give no judgement. | "It depends on the application", "I always review" |
| 5 Predict, 30 s | B1, start the timer, vote A or B, ask why. Then B2 to B5. | **B.** Some choose A because it has more checks. Key: `normalize()` runs before the check |
| 11 Find the line, 60 s | B0 read the code aloud. B1, start the timer. Collect answers before B2. | **Line 3**, `"AES"` without a mode. `getBytes()` is also a fair point |
| 14 Interpret, 45 s | B1 and B2 show the result. B3, start the timer. Hear the audience before B4. | "Useless for security" (ask: this version, this test?), "too large", "reviewed does not mean understood" |
| 16 Discuss in pairs, 30 s | B1, start the timer. Ask "What did you decide?" before B2. | "No, tests cover expected input." "Yes, if there are security tests": then a security check was added |
| 19 Pull request, 60 s | B1, start the timer, work in pairs. Collect findings, then B2 to B4 confirm them. B5 is the checklist. | SQL joined to input, password in code, no visible access check, new library, weak test |
| 21 Poll again, 30 s | B1, vote. The first vote appears after your first click on +. Ask who changed. B2, final question. | "The encryption example", "still depends, but now I know on what" |

If you skip the tally, ask people to remember their answer. The closing poll then shows only the new votes.

## If you are late
| Behind by | Cut |
|---|---|
| 1–2 min | Optional questions; one answer instead of several on 14 and 16; spoken reasons on 2 |
| 3–4 min | Also shorten 7, 9 and 15 to one sentence per build |
| 5 min or more | Also use a show of hands on 16, collect only three findings on 19, and skip slide 12 |

Never cut: 5, 10, 11, 13 and 20. Going to a slide directly: type its number, then Enter.

## If something goes wrong
- **The audience missed an animation:** press R. It ends in the same state.
- **You need their eyes on you:** press B, press it again to return.
- **You clicked too far:** press ←. Finished builds stay complete.
- **Presenter window closed:** click the deck, press P. Clock, slide and votes are kept.
- **The page was reloaded or closed by accident:** reloading keeps slide, clock and votes while the tab is open. In a new tab, type the slide number and Enter.
- **Notes appeared on the projector:** press Esc in either window.
- **Browser trouble:** show `presentation.pdf`. It contains the final state of every slide; on slides 5, 11 and 19 this includes the answers.

## Your name on slide 1
In `source/slides/01-opening.html`, replace the comment "Your name" with `<p class="speaker">Your name, institution</p>`. Then run in the project folder:
`node ~/presentation-architect/engine/bin/pa.mjs all .`
