# Brief — Security of AI-Generated Code
Type: interactive academic technical session (conference-workshop feel) · Language: en (ltr) · Duration: ~50 min · Slides: ~21 (user's structure; adjustable if progression is kept)
Objective: afterwards the audience can explain why working code can be insecure, state what the five papers show (and do not show) about AI-generated code, and name the checks such code needs before production.
Audience: university level, technical; NOT assumed to have a deep security background.
Research mode: C (hybrid). The five papers are primary. External sources ONLY to define fundamental software-security concepts (e.g. OWASP, CWE/MITRE, NIST), always visibly marked as background and never presented as findings of the five papers.
Priorities, in order: academic accuracy > understandability > ease of presenting > visual storytelling > audience participation > professional design > technical reliability.

## Primary papers
P1 https://www.frontiersin.org/journals/big-data/articles/10.3389/fdata.2024.1386720/full
P2 https://proceedings.mlr.press/v318/amro26a.html
P3 https://arxiv.org/abs/2508.14727
P4 https://arxiv.org/abs/2605.24298
P5 https://arxiv.org/abs/2508.16419
Read the full papers, not abstracts. An inaccessible paper is reported, never faked.

## Structure (starting point; storytelling may improve it if the research supports that)
Part 1 Introduction: 1 Opening, central question "Can we trust code that AI writes for us?" · 2 Poll "Would you deploy AI-generated code into a production application without reviewing it?" (no preferred answer revealed) · 3 What is software security (security, vulnerability, threat, attack, secure coding, why working code can be insecure) · 4 Functional correctness vs security
Part 2 AI-generated code: 5 How AI generates code (flow diagram) · 6 Why it matters (evidence only; no unsupported adoption/productivity claims)
Part 3 Risks: 7 Security landscape (categories supported by the papers, or marked background) · 8 Why AI can generate insecure code · 9 SQL-injection demonstration (app, input, unsafe query, animated data flow, weakness, impact, secure version, comparison; educational and safe) · 10 Code challenge "Can you identify what is wrong with this implementation?" (reveals: vulnerable line, explanation, impact, fix — each separately)
Part 4 Evidence: 11 What the research asks (five papers together, brief) · 12–14 Key findings (numbers, comparisons between studies, limitations; every statistic cited) · 15 Critical discussion "If AI-generated code passes functional tests, should we consider it secure?"
Part 5 Mitigation: 16 How to make it more secure (secure prompting, human review, SAST, dependency scanning, automated security testing, threat modeling, coding standards, developer responsibility; advantages AND limits) · 17 Secure AI-assisted workflow (Requirements → AI generation → Human review → Automated security checks → Testing → Approval → Production; no single tool guarantees security) · 18 Scenario "You are reviewing a pull request containing AI-generated code. What would you check before approving it?" then a structured checklist
Part 6 Conclusion: 19 Final takeaways, balanced answer to the central question and its conditions · 20 The opening poll again · 21 References (all primary papers + additional sources)
NOT one slide per paper. One coherent story, one idea per slide.

## Timing guide (minutes)
Intro + poll 5 · Fundamentals 7 · AI background 6 · Risks 9 · Research 10 · Code challenges 5 · Mitigation 5 · Conclusion 3 = 50

## Participation: 5–7 moments spread across the talk
Opening poll · code challenge · predict the outcome (two implementations, which is safer and why, progressive reveal) · research discussion (show a finding, audience interprets it BEFORE the authors' conclusion) · critical question · PR scenario · final poll.
All work with a show of hands. Polls have presenter-operated on-screen tallies (click to add votes) and are optional; no external services. The final poll compares with the opening tally when one was recorded. Answers never show before the presenter reveals them. Every interaction has a visible audience cue (what to do, how long).

## Design
Modern, minimal, sophisticated, technical, academic. Strong type, clear hierarchy, readable code, meaningful metaphors, layouts that vary with content. Avoid: long paragraphs, bullet walls, stock AI imagery, decoration, heavy gradients, small text.

## Motion
High priority: visually explanatory and always presenter-controlled. Concept diagrams, code line by line, vulnerable line and input highlighted, data flow through the app, secure alternative, side-by-side comparison, charts with progressive reveal, smooth consistent transitions. No important explanation starts before the presenter asks for it.

## Presenter controls (deck-level extension in source/scripts/, NEVER edit ~/presentation-architect)
Engine already has: → Space next, ← previous, F full screen, P presenter window, N notes, O overview, B/W blank, Home/End, ? help, progress bar, counter.
To add:
- R: replay the current build's animation (or the slide's entrance at build 0); must land in exactly the same state.
- K: pause / continue the running animation, with a visible "Paused" indicator. → while paused must resume cleanly, never strand a half-drawn state.
- Esc: leaves full screen / closes help, notes or overview. It must NOT open the overview (the engine default); O does that.
- T: show/hide a small timer on the audience screen (off by default). Shift+T resets.
- Presenter window: current + next, clock, elapsed vs planned time (ahead/behind), per-slide planned minutes, notes, "this build / next build" cue, and Prev, Next, Replay, Pause buttons. It must take the same keys. Speaker notes never show on the audience display unless N is pressed.
- Help card lists the final key map.
Known engine pitfall: stepping back runs gsap clearProps:'all' on [data-step] elements, which wipes their inline styles. Never put inline style on an element with data-step; use CSS classes. Do not use data-step for unrelated purposes.

## Speaker notes, every slide
Say · Key points · Context · Ask (question + expected answers) · Per-build cues (Build 1: …) · Transition · Planned minutes.

## Deliverables
presentation.html · presentation.pdf · research/ (incl. research-summary.md over all five papers) · presenter-guide.md (50-min timeline, interaction instructions, key map) · quality-report.md · source/ with diagrams and charts · references slide
