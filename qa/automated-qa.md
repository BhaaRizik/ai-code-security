# Automated QA — Security of AI-Generated Code

Generated 2026-12-28T09:20:05.437Z by Presentation Architect engine 1.0.0.

## Build

| Item | Value |
|---|---|
| Slides | 23 |
| Language / direction | en / ltr |
| Motion profile | subtle |
| HTML size | 1.63 MB (single self-contained file) |
| Libraries | gsap@3.15.1, echarts@6.1.0 |
| Fonts | Manrope Variable, JetBrains Mono Variable |
| Build errors / warnings | 0 / 0 |


## Rendered-slide audit

Critical **1** · Major **5** · Minor **16** · Live keyboard navigation: ✖ stopped early

Contact sheet: `previews/contact-sheet.png`

- **CRITICAL** navigation: Keyboard navigation stopped at slide 14 of 23

| # | Heading | Words | Builds | Min contrast | Findings |
|---|---|---|---|---|---|
| 1 | Can we trust code that AI writes for us? | 26 | 3 | 5.87 | — |
| 2 | Would you deploy AI-generated code into a production applica | 24 | 1 | 8.65 | — |
| 3 | Software security means protecting a system when someone tri | 88 | 5 | 5.43 | — |
| 4 | Functional tests check expected use; security also depends o | 93 | 4 | 4.85 | M:text-density |
| 5 | Both versions return the report. Which one is more secure, a | 143 | 5 | 6.32 | M:text-density |
| 6 | A language model writes code by choosing one likely token af | 75 | 5 | 6.32 | M:bullets |
| 7 | Studies find vulnerabilities in AI code, but their rates mea | 117 | 4 | 6.32 | M:text-density |
| 8 | Four categories made up most vulnerabilities detected in one | 96 | 5 | 6.32 | M:text-density |
| 9 | Researchers propose explanations, but none of these papers t | 83 | 3 | 5.43 | — |
| 10 | SQL injection happens when user input becomes part of the co | 116 | 9 | 4.85 | M:text-density, M:bullets |
| 11 | Can you identify what is wrong with this implementation? | 161 | 6 | 5.62 | M:small-text, M:text-density, M:bullets |
| 12 | Three papers study AI as the writer; two study AI as the rev | 95 | 2 | 6.32 | M:text-density, M:bullets |
| 13 | Does asking for secure code make AI-generated code more secu | 59 | 4 | 6.32 | — |
| 14 | An AI reviewer read 1,011 files. What does this result mean? | 64 | 5 | 7.35 | — |
| 15 | Chat models did well on short samples, less well on advanced | 70 | 4 | 6.32 | — |
| 16 | If AI-generated code passes functional tests, should we cons | 68 | 5 | 6.32 | — |
| 17 | Each security measure helps with something and misses someth | 143 | 4 | 6.32 | M:text-density |
| 18 | A recommended workflow puts four checks between AI generatio | 88 | 4 | 5.43 | M:bullets |
| 19 | You are reviewing this pull request. What would you check be | 112 | 5 | 4.85 | M:text-density, M:bullets |
| 20 | Trust AI-generated code to the extent that it has been check | 93 | 3 | 5.87 | M:text-density, M:bullets |
| 21 | Would you deploy AI-generated code into a production applica | 35 | 2 | 8.65 | — |
| 22 | References: primary papers | 176 | 0 | 6.32 | M:text-density |
| 23 | References: studies cited through P1, and background | 321 | 0 | 6.32 | M:text-density, M:bullets |

### Finding details

**Slide 4** (`slides/04-function-security.html`, preview `previews/slide-04.png`)
- minor · text-density · 93 words — consider condensing

**Slide 5** (`slides/05-two-versions.html`, preview `previews/slide-05.png`)
- major · text-density · 143 words on one slide — split it or move detail to notes/appendix

**Slide 6** (`slides/06-tokens.html`, preview `previews/slide-06.png`)
- minor · bullets · 16 bullet items — prefer ≤ 5 or a visual structure

**Slide 7** (`slides/07-rates.html`, preview `previews/slide-07.png`)
- minor · text-density · 117 words — consider condensing

**Slide 8** (`slides/08-categories.html`, preview `previews/slide-08.png`)
- minor · text-density · 96 words — consider condensing

**Slide 10** (`slides/10-sqli.html`, preview `previews/slide-10.png`)
- minor · text-density · 116 words — consider condensing
- minor · bullets · 15 bullet items — prefer ≤ 5 or a visual structure

**Slide 11** (`slides/11-challenge.html`, preview `previews/slide-11.png`)
- minor · small-text · Font size 19.2px is small for body content (≥ 24px recommended) · `div.code-bar > span > span.ref` · “[P4]”
- major · text-density · 161 words on one slide — split it or move detail to notes/appendix
- minor · bullets · 7 bullet items — prefer ≤ 5 or a visual structure

**Slide 12** (`slides/12-papers.html`, preview `previews/slide-12.png`)
- minor · text-density · 95 words — consider condensing
- minor · bullets · 8 bullet items — prefer ≤ 5 or a visual structure

**Slide 17** (`slides/17-measures.html`, preview `previews/slide-17.png`)
- major · text-density · 143 words on one slide — split it or move detail to notes/appendix

**Slide 18** (`slides/18-workflow.html`, preview `previews/slide-18.png`)
- minor · bullets · 12 bullet items — prefer ≤ 5 or a visual structure

**Slide 19** (`slides/19-pr.html`, preview `previews/slide-19.png`)
- minor · text-density · 112 words — consider condensing
- minor · bullets · 16 bullet items — prefer ≤ 5 or a visual structure

**Slide 20** (`slides/20-conclusion.html`, preview `previews/slide-20.png`)
- minor · text-density · 93 words — consider condensing
- minor · bullets · 14 bullet items — prefer ≤ 5 or a visual structure

**Slide 22** (`slides/22-references.html`, preview `previews/slide-22.png`)
- major · text-density · 176 words on one slide — split it or move detail to notes/appendix

**Slide 23** (`slides/23-references-more.html`, preview `previews/slide-23.png`)
- major · text-density · 321 words on one slide — split it or move detail to notes/appendix
- minor · bullets · 24 bullet items — prefer ≤ 5 or a visual structure


## PDF validation

- File: `presentation.pdf` · 1.42 MB · 23 pages · 1440×810 pt (16:9)
- Fonts: Manrope-Medium [Type3], Manrope-ExtraBold [Type3], Manrope-SemiBold [Type3], Manrope-ExtraLight_wght28A0000 [Type3], Manrope-Bold [Type3], Manrope-ExtraLight_wght2EE0000 [Type3], JetBrainsMono-Regular_wght2580000 [Type3], ArialMT [Type0], JetBrainsMonoRoman-Bold [Type3], JetBrainsMono-Regular_wght1C20000 [Type3], JetBrainsMono-Regular_wght2EE0000 [Type3], JetBrainsMono-Regular_wght28A0000 [Type3], JetBrainsMonoRoman-Medium [Type3], JetBrainsMono-Regular_wght2260000 [Type3]
- PDF↔HTML pixel difference: max 0.04%, mean 0.00%
- RTL text extractable: no/not applicable
- No PDF findings.

## Gate

**BLOCKED** — 1 critical issue(s) must be fixed before delivery.
