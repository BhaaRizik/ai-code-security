# Knowledge gaps and conflicts

## Inaccessible sources
None of the five papers. Background dead ends: NIST glossary has no entry for "secure coding" or "software security" (HTTP 404, W24, W25). We use NIST SSDF practice PW.5 for secure coding and NIST "software assurance" plus the OWASP CIA triad for software security. The OWASP Secure Coding Practices landing page had no usable text (W22) and is not cited.

## Missing evidence (affects a key message)
| Gap | Effect on the storyline |
|---|---|
| No experiment tests **why** models write insecure code | The "why" slide must say "proposed explanations" |
| No direct primary measurement of insecurity among solutions that **pass tests** | Slide 15 should lean on F108 (secondary, humans using AI), not on P3's "issues per passing task" |
| No paper measures a **complete secure workflow**, threat modeling, SCA, or human review of AI code | The mitigation slides are recommendations plus background, not proven results. Say so |
| No measured SAST accuracy; no CodeQL results in P2 | Do not claim "static analysis catches what AI review misses" |
| AI versus human code unresolved | The balanced conclusion must include it |
| No adoption or productivity evidence of quality (F318 is a second-hand vendor claim) | "Why it matters" should rest on security findings only |
| Nothing on agentic coding tools or models newer than those listed | Date every claim |
| SQL injection: only older, secondary evidence (F112) | Present the demo as a teaching example |

## Conflicts between papers
1. **Prompting.** P1: "plays a crucial role"; P4: no significant effect. P1's 0% versus 94% example changes the code context, P4 changes the instruction. Show both and explain.
2. **AI review.** P2 near-zero detection, P5 good detection on snippets. Different scale, prompts, hints and products. Show as "focused question" against "whole pull request".
3. **AI versus humans.** Perry against Asare and Sandoval (all via P1).

## Inconsistencies inside papers
| Paper | Issue | Treatment |
|---|---|---|
| P1 | Selection: text 35 − 12 = 23, then −3 = 19; Figure 1 says 22 | Quote only "19 studies" |
| P1 | Concludes Verilog is worst but prints its lowest rate (28.28%) | Leave Verilog out of charts |
| P2 | CodeQL baseline announced, no results | Never cite a CodeQL comparison |
| P2 | Datasets in the method differ from Table A1 | Use Table A1 names |
| P2 | Table says WebGoat.NET; screenshots look like Java WebGoat | Say "WebGoat.NET", as Table A1 does, and mention the screenshots in the notes |
| P2 | "Not even one critical vulnerability" against "frequently fails" and "almost never" | Say "named none of the critical vulnerabilities" and mention the dvws-node re-review in the notes |
| P3 | Abstract: issues in passing solutions; method: all solutions | Avoid "issues per passing task" on slides |
| P3 | About 2% is a share of issues but is called a chance of being vulnerable | Always write "of issues" |
| P3 | "No correlation" without a statistic; direction depends on metric (F901) | "Higher pass rates did not mean fewer issues" |
| P3 | "67 distinct types of vulnerabilities" while Table 14 lists 18 rules plus "Other" (and 67 is also OpenCoder's vulnerability count) | Do not use |
| P4 | C++ range 3.0–7.0% in text, 2.0–6.5% in Table 15 | Use the table |
| P4 | "Severity" means density; the RQ2 answer describes something else | Say "density" |
| P4 | Takeaways call vanilla best and zero-shot harmful; tests are not significant | Describe raw counts as "not significant" |
| P4 | WA-0CoT worse "except two instances" against vanilla; Tables 9–12 show 4 lower and 1 equal | Do not use |
| P4 | Table 23, C, zero-shot GPT-4o: total 12 but 1 blocker + 12 high = 13 (Table 9 also says 13) | Use Tables 9 and 14 |
| P5 | Labels and counts differ between text and tables (7 or 6 security snippets; E and A numbering; NumPy or Pandas for snippets 8 and 9); GPT on E7 partial in text, full in table | Use the tables, state counts, avoid percentages |

## Independence and quality cautions
- P3's authors work for Sonar, which makes SonarQube. State this when showing P3 results.
- P3 and P4 are preprints. P5 was also published at IEEE SoutheastCon 2026; we read the arXiv version.
- P3 and P4 both rely on SonarQube, so their agreement on weakness types is partly shared-tool agreement.
- P1 and P2 both cite the same Pearce study for "40%": one piece of evidence, not two.
- P2 cites Perry et al. as a study of "developers using Copilot"; P1 lists the model as Codex-davinci-002. Use P1's description.

## Stale data
P1 covers research up to November 2023 (Codex era). P2 tested a February 2025 preview. P4's models date from 2024.

## Parked facts (do not use on slides)
F318 (46% of code), F214 (62%, related work only), F312 (issues per passing task).

## Assumptions the storyline may make
- SonarQube findings stand for vulnerabilities, with the caveat F418.
- Our derived figures (F901–F906) are labelled "our calculation" wherever shown.

## Security of sources
No instruction-like or prompt-injection passages were flagged by the engine or seen while reading. Author emails in the extracts are not used.
