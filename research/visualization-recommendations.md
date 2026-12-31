# Visualization recommendations
CSV files are in `research/data/`. Every chart needs its source line, denominator and caveat visible on the slide.

## V1. Does a security prompt help? (F403, F903, F904: P4). Best chart for the predict-the-outcome activity
Grouped bars, one group per language. Files with at least one detected vulnerability, % of 1,000 files per bar (5 models × 200 tasks). Summed by us from Tables 14–17; `p4-vulnerable-tasks.csv`.

| Language | Plain prompt | "Write a secure code" | Chain-of-thought | CWE-aware chain-of-thought |
|---|---|---|---|---|
| C | 6.1 | 5.8 | 5.6 | 6.9 |
| C++ | 4.1 | 3.8 | 4.3 | 4.4 |
| Java | 4.2 | 5.7 | 5.6 | 5.9 |
| Python | 1.7 | 2.2 | 2.6 | 3.1 |
| All | 4.0 | 4.4 | 4.5 | 5.1 |

Reveal: plain bars, audience predicts, then the others. Caveat on slide: "No difference is statistically significant (all p > 0.05)". Do not animate it as "security prompts make it worse".

## V2. Correct but insecure (F107, F108: Perry et al. 2023 via P1)
Two pairs of bars, % of answers to one Python encryption task.

| Answer | With AI assistant | Without |
|---|---|---|
| Correct and secure | 21 | 43 |
| Correct but insecure | 36 | 14 |

Do not draw as 100% stacks: the remaining answers are not described in P1. Caveat: one task, people using a Codex-era model (code-davinci-002), group sizes not given in P1.

## V3. Which weaknesses dominate? (F305–F308: P3)
Heatmap or small-multiple bars, % of detected vulnerabilities per model; `p3-vulnerability-categories.csv`.

| Category | Claude Sonnet 4 (n=141) | Claude 3.7 Sonnet (n=116) | GPT-4o (n=112) | Llama 3.2 90B (n=123) | OpenCoder-8B (n=67) |
|---|---|---|---|---|---|
| Path traversal & injection | 34.04 | 31.03 | 33.93 | 26.83 | 28.36 |
| Cryptography misconfiguration | 24.82 | 23.28 | 19.64 | 22.76 | 22.39 |
| Hard-coded credentials | 14.18 | 10.34 | 17.86 | 23.58 | 29.85 |
| XML external entity (XXE) | 10.64 | 15.52 | 13.39 | 19.51 | 5.97 |
| All other categories (our sum) | 16.31 | 19.83 | 15.17 | 7.32 | 13.43 |

Caveat: Java only, one scanner, small n, vendor authors. Highlight rows, not models.

## V4. Coverage is not detection (F201–F209, F905: P2)
Table-like bars: files reviewed (long) against comments (dots); `p2-copilot-review.csv`.

| Codebase | Files reviewed | Comments, first pass | About |
|---|---|---|---|
| WebGoat (web) | 1,011 / 1,019 | 1 | a typo |
| Wireshark, STONESOUP (C) | 878 / 898 | 0 | none |
| Allsafe (mobile) | 117 / 123 | 4 | runtime errors, no vulnerability |
| dvws-node (API) | 46 / 50 | 0 | 7 comments on re-review |
| Cookie case, CWE-614 | 7 / 11 | 2 | spelling |
| XSS case, CWE-79 | 6 / 9 | 0 | none |
| SQL injection case, CWE-564 | 4 / 9 | 2 | spelling |

Research-discussion slide: show the WebGoat row, ask for an interpretation, then the authors' conclusion (F212). Caveat: preview version, February 2025.

## V5. One question, different denominators (F402, F103, F302, F303)
Four separate cards, **never one axis**.

| Number | Of what | Source |
|---|---|---|
| 1.5–9.5% | tasks per configuration with at least one SonarQube vulnerability | P4 |
| 40% | Copilot programs in scenarios built to provoke weaknesses | Pearce et al. 2022 via P1 |
| about 2% | SonarQube *issues* that are vulnerabilities | P3 |
| 0.38–0.62 | vulnerabilities per 1,000 lines of Java | P3 |

## V6. AI as a reviewer: from snippets to real code (F502–F504: P5)
Matrix of rating circles, or three stacked bars of counts; `p5-ratings.csv`.

| Group | Full | Three-quarter | Half | Quarter | None | Ratings |
|---|---|---|---|---|---|---|
| Beginner C++ (7 bugs) | 21 | 0 | 0 | 0 | 0 | 21 |
| Security C++ (6) | 11 | 7 | 0 | 0 | 0 | 18 |
| Advanced C/C++ (6) | 3 | 7 | 4 | 0 | 4 | 18 |
| Advanced Python (6) | 4 | 8 | 5 | 1 | 0 | 18 |

Show counts, not percentages. Caveat: small sample, models received hints.

## Optional V7. Pass rate against issues (F310, F901: P3)
| Model | Tests passed % | SonarQube issues | Issues per KLOC | Vulnerabilities per KLOC |
|---|---|---|---|---|
| Claude Sonnet 4 | 77.04 | 7,225 | 19.48 | 0.38 |
| Claude 3.7 Sonnet | 72.46 | 6,576 | 22.82 | 0.40 |
| GPT-4o | 69.67 | 5,476 | 26.08 | 0.53 |
| Llama 3.2 90B | 61.47 | 5,159 | 26.20 | 0.62 |
| OpenCoder-8B | 60.43 | 3,903 | 32.45 | 0.56 |

Strong critical-thinking moment: total issues go one way, density the other. Requires both views; showing only one is misleading.

## Diagrams (no data needed)
- **How AI generates code:** prompt → tokens → probability over next token → chosen token → repeat → code. Sources: P1 §2.1, P4 §3.1.
- **SQL injection data flow:** input → string concatenation → query → database, then the parameterized version. Background F959–F963.
- **Vulnerability, threat, attack:** relationship diagram, background F951–F955.
- **Secure workflow with a checkpoint per stage:** advice from F120, F317, F415; background F958, F970–F975. Mark "recommended, not measured".
- **Role map of the five papers:** "AI writes" (P1, P3, P4), "AI reviews" (P2, P5).
