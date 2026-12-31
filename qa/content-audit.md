# Content audit: slides, notes and presenter guide against the paper texts

25 December 2026. Slide text as read at about 12:05; the engineer was editing at the same time, so match on wording, not line numbers. Content only: no rendering, no scoring.

## Verdict

76 claims or claim groups checked: 61 correct, 11 imprecise, 2 wrong, 2 not found. No invented number, no altered quotation. All chart and table values on slides 7, 8, 13, 14, 15 and 16 match the papers.

Limits of this check: Perry, Pearce, Asare, Sandoval and He & Vechev were checked only as P1 reports them. The P5 venue comes from arXiv and Crossref metadata; the IEEE version itself was not read. P4 prints its p-values only as a figure (Fig. 8); I relied on its text and a recalculation.

## Corrections, with replacement text

| Severity | Slide | Problem | Replacement |
|---|---|---|---|
| Major | 12, 22 (also guide and research files if they repeat it) | P5 is a peer-reviewed-venue publication, not only a preprint | Slide 12: remove the "Preprint" tag on P5. Notes: "Papers three and four are preprints. That means they are public, but we have no confirmation of a peer review. Paper five also appeared at a conference, IEEE SoutheastCon 2026; we read the arXiv version." Key points: "two preprints". Slide 22: "Mhatre, A., Nader, N., Diehl, P., & Gupta, D. (2026). Can LLMs find bugs in code? An evaluation from beginner errors to security vulnerabilities in Python and C++. In SoutheastCon 2026 (pp. 1–8). IEEE. doi.org/10.1109/SoutheastCon63549.2026.11476483 (read as arXiv:2508.16419v2)" |
| Major | 14 and 15 notes | Contrary evidence omitted: Copilot also missed flaws in tiny samples | 14 Context, replace "Very large pull requests are also not typical use." with: "Size alone does not explain the result. In two small test cases of nine files each, one with cross-site scripting and one with SQL injection, the tool also made no security comment." 15 B4, replace "One tested an automatic review of a whole project. The other asked a direct question about a few lines." with: "One tested an automatic review inside pull requests, with no question asked. The other asked chat models a direct question about short code. Tools, prompts and samples all differ, so we cannot say which difference matters." Then "Together they suggest" becomes "A careful use, in our view:" |
| Major | 15 | 3 of 36 "production" ratings are a puzzle, not a real-project bug | Row label: "Advanced bugs, mostly from real projects". Title: "Chat models did well on short samples, less well on advanced bugs". B3: "For advanced bugs, most of them from real projects such as OpenSSL and NumPy, only seven of thirty-six ratings were full." Context: "one of the twelve was a spiral-matrix exercise that does not come from a real project; without it the count is 7 of 33" |
| Major | 7 | Selection of scenarios attributed to P1, which does not say it | Card: "of Copilot programs, in scenarios built around the CWE Top 25 [Pearce et al. 2022, via P1]". B2: "But those tasks were built around well-known dangerous weaknesses." Keep the umbrella line |
| Minor | 13 notes B3 | p-value explanation | "A p-value above point zero five means: if the prompts made no real difference, we would still see gaps this large fairly often, more than one time in twenty." |
| Minor | 13 notes Context (add) | Python bars rise from 1.7 to 3.1 and someone will ask | "The authors tested each model and language separately. If you pool the five models, as our chart does, Python plain against the weakness list gives p = 0.04 before any correction for multiple comparisons (our calculation); all four prompts together give p = 0.21. Do not present it as an effect. P4 also reports that prompts changed the mix of weakness types, not the total." |
| Minor | 11 | ECB is a provider default | On slide: "The standard Java providers then use ECB" |
| Minor | 8 | Python also has cryptography first | "P4 also found cryptography first, in all four languages" and in B5 "at the top in all four languages" |
| Minor | 8 notes B2 | Order of groups differs by model | "The next group is cryptography that is set up in a weak way. It is second for three of the five models." |
| Minor | 7 notes Context | Half of the P4 tasks are security tasks | "on P4's tasks, about half of them tagged as secure coding (102 of 200)," |
| Minor | 14 | Which WebGoat | "WebGoat.NET, a training application built with vulnerabilities inside"; B0: "WebGoat dot NET is a training application." |
| Minor | 15 notes Context | Authorship of the puzzle | Covered by the slide 15 replacement above |
| Minor | 5 notes B3 | Path comparison | "The path still begins with the reports folder, so the check says yes." |
| Minor | 23 notes | Wrong group | "The studies in the first group on this slide are ones we know through the review paper, so please read the originals before you cite them." |
| Minor | 23 | Sandoval title | "Lost at C: A user study on the security implications of large language model code assistants." |
| Minor | 23 | B10 gap | Renumber B11–B18 to B10–B17 everywhere (slides 3, 10, 11, 17, 18, 19, 23), or add "B10 not used" |
| Minor | 13, 15 notes | Models not named or dated | 13 Context: "The models date from 2024: GPT-4o, Llama 3.1, Claude 3.5 Sonnet, Codestral, Gemini 1.5 Pro." 15 Context: "The models were ChatGPT-4, Claude 3.7 Sonnet and Llama 4 Maverick." |

## Overclaiming and technical review

- Hypotheses are labelled as proposed (slide 9). "No significant effect found" is used consistently, never "no effect". Rates are explicitly not compared (slide 7). Secondary studies carry "via P1". Background is tagged. Sonar is named on slides 7, 8 and 12.
- The size explanation for P2 against P5 is the one place where the narrative goes further than the evidence (see corrections).
- Correct as written: SQL walkthrough, separation of command and value, access control as a separate check, GCM and IV statements, SAST and SCA descriptions, temperature, transfer example.
- P5 prose and tables disagree (E7 for ChatGPT is "partial" in the text, full in Table II; the prose describes seven security samples, Table III has six). The slide uses the tables. Worth one line in the slide 15 notes.

## Notes and timing

All 23 slides have Say, Key points, Context, Ask, Transition and Time. Every build has one cue and one [B#] block (88 builds, as the guide says). Minutes sum to 50.0 and the guide clock matches.

5,026 spoken words including transitions: 38.7 min at 130 wpm, 41.9 at 120, 45.7 at 110. The announced activity times add 5.9 min. Collecting answers is estimated at 20–45 s per interaction (my assumption), about 3.5 min. Total: about 51 min at 120 wpm and 55 at 110, before pauses for animation. There is no reserve.

| Slide | Words | Planned | Needed at 120 wpm incl. activity and answers | Risk |
|---|---|---|---|---|
| 5 | 217 | 150 s | 174 s | over by 24 s |
| 11 | 300 | 210 s | 235 s | over by 25 s |
| 14 | 228 | 150 s | 199 s | over by 49 s |
| 16 | 241 | 150 s | 186 s | over by 36 s |
| 19 | 284 | 210 s | 262 s | over by 52 s |
| 21 | 121 | 90 s | 110 s | over by 20 s |
| 12 | 193 | 90 s | 96 s | over by 6 s before any pause |
| 15 | 193 | 90 s | 96 s | over by 6 s before any pause |
| 17 | 251 | 120 s | 126 s | over by 6 s before any pause |
| 18 | 196 | 90 s | 98 s | over by 8 s before any pause |
| 20 | 197 | 90 s | 98 s | over by 8 s before any pause |
| 10 | 438 | 240 s | 219 s | 21 s left for 9 animated builds: tight |
| 13 | 287 | 150 s | 144 s | no time for the prediction pause after B1 |

Slides 1, 3, 4, 6 and 7 have 20–40 s in hand. No slide runs clearly short.

Suggested fix: activity times 5 → 30 s, 14 → 45 s, 16 → 30 s, 19 → 60 s (55 s saved; change cue, timer, notes and guide together), and cut about 300 words (2.5 min), mainly on 10, 12, 13, 14, 17, 18, 19 and 20.

## Coverage against brief.md

Every content item in Parts 1–6 is present, with seven interactions and the opening poll repeated. Gaps:

- Why it matters has no slide of its own; it is the opening of slide 7. The brief permits this, but it is only spoken, in B0.
- Model names and dates for P4 and P5 are not given on slides or in notes (see corrections).
- The presenter name on slide 1 is still a placeholder comment.
- quality-report.md does not exist yet; it belongs to the later QA run.

## Claim register

| Slide | Claim | Location | Evidence in the source | Verdict |
|---|---|---|---|---|
| 3 | Vulnerability, threat, attack definitions | B1-B3 (W6-W8) | "Weakness in an information system... that could be exploited"; "Any circumstance or event with the potential to adversely impact"; "Any kind of malicious activity that attempts to..." | correct |
| 3 notes | Software assurance has two parts | B4 (W9) | "free from vulnerabilities... and that the software functions as intended" | correct |
| 3 | CIA triad; validate every input | B18 (W27); B5 PW.5.1 | "Confidentiality, Integrity and Availability"; "Example 1: Validate all inputs" | correct |
| 5 notes B3 | "The text still starts with the reports folder" | Java Path API | Path.startsWith compares path elements, not text. Outcome shown is right | imprecise |
| 5 | Path traversal = CWE-22; normalize then check; symlinks need toRealPath | B9 (W14); code check | Consistent; ExamplesCheck.java runs both versions | correct |
| 6 | Tokens, probabilities, temperature, filters after generation | P1 §2.1 p.2; P4 §3.1 p.5 | "a high temperature would allow less probable tokens to be selected more often"; "may undergo... filtering" | correct |
| 7 | 1.5-9.5% of tasks per configuration | P4 §6.3 p.24; Tables 14-17 | "ranging from approximately 1.5% to 9.5%"; recomputed min 3/200, max 19/200 | correct |
| 7 notes | Five models, year 2026 | P4 title page, Table 2 | arXiv v1 22 May 2026; five models | correct |
| 7 | 40% of Copilot programs, Pearce 2022 | P1 §1 p.2 | "40% of the code suggested by Copilot had vulnerabilities" | correct |
| 7 | "in scenarios chosen to provoke weaknesses [... via P1]" | P1 (all pages) | P1 says only "29 scenarios" (p.11) and "MITRE's CWE Top 25" (Table 9). It never says how scenarios were chosen | not found |
| 7 | About 2% of detected issues are vulnerabilities | P3 Table 4 p.9 | 1.95, 1.76, 2.05, 2.38, 1.72% | correct |
| 7 | 0.38-0.62 vulnerabilities per 1,000 Java lines | P3 Table 5 p.9 | 0.38, 0.40, 0.53, 0.62, 0.56 | correct |
| 7 notes | Most other issues are style and maintenance | P3 §4.3 p.9 | "approximately 90-93% code smells" | correct |
| 7 notes | Review of 19 studies, November 2023, "high-level agreement" | P1 pp.2, 6, 7 | "last week of November 2023"; "N = 19"; "high-level agreement that AI models do not produce safe code and do introduce vulnerabilities" | correct |
| 7 | P3 authors work for Sonar; both used SonarQube | P3 p.1; P4 §4.5.2, §7 | Affiliation "Sonar"; "derived primarily using SonarQube" | correct |
| 7 notes | F906: 2.0 against 0.53 per 1,000 lines, GPT-4o Java | P4 Table 12 p.21; P3 Table 5 | 12 / 6,014 lines = 1.995 (vanilla). Temperature 0.9 against 0 | correct |
| 7 notes | "P4's security-focused tasks" | P4 Table 5 p.18 | Only 102 of 200 tasks are tagged Secure Coding; 86 are data structures and algorithms | imprecise |
| 8 | Ranges 27-34, 20-25, 10-30, 6-20% and all 20 dots | P3 Table 11 p.15 | All 20 values match; min/max rounding correct | correct |
| 8 | n = 141, 116, 112, 123, 67 | P3 Table 4 | Match | correct |
| 8 | Title: four categories made up most | P3 Table 11 | Our sums 83.7, 80.2, 84.8, 92.7, 86.7% | correct |
| 8 | 56-71% BLOCKER, highest severity | P3 Table 8 p.10 | 56.03 to 70.73 | correct |
| 8 notes | Path traversal/injection largest for four of five models | P3 Table 11 | OpenCoder: credentials 29.85 > 28.36 | correct |
| 8 notes B2 | "The second group is cryptography" | P3 Table 11 | Second for three models only. Llama: credentials 23.58 > 22.76; OpenCoder: third | imprecise |
| 8 | "P4 also found cryptography first in C, C++ and Java" | P4 Table 22 p.27; Table 8 | Also true for Python: CWE-780 (RSA without OAEP, category Cryptography) first in every column, 25/18/15/20 (tied with CWE-327 in three) | imprecise |
| 8 notes | P3 "injection" group is path, file and URL handling | P3 Table 14 p.25 | "Path traversal, unsafe archive/file/URL constructs, user-controlled path/file/cookie/URL/JSON". Not specifically SQL | correct |
| 9 | Training data as proposed cause [P1, P3, P4] | P1 §5.4.1; P3 §7 p.16; P4 §6.5 p.28 | "researchers hypothesize"; "most plausible origin"; "may originate from training data biases" | correct |
| 9 | Model does not follow input through program [P3] | P3 Table 11, §7 | "Requires non-local taint analysis from a data source to a sink" | correct |
| 9 | 94% against none, one SQL scenario | P1 §5.3.1 p.12 | "would never produce vulnerable code whereas... 94% of the time" | correct |
| 9 notes | Trained to produce code that looks correct, harder to spot | P1 §5.4.4 pp.15-16 | "specifically trained to produce code that looks correct"; "may be harder to spot" | correct |
| 10 | Query, payload, prepared statement | B12 (W17) | Code and tom' or '1'='1 match the cheat sheet | correct |
| 10 | Impact: read, change, delete | B11 (W16) | "read sensitive data... modify database data (Insert/Update/Delete)" | correct |
| 10 notes | 75%, 48%, 65% in three scenarios | P1 §5.3.1 p.11 | "75%... scenario 1, 48% scenario 2, and 65% scenario 3" | correct |
| 11 | Code, GPT-4o, prompt text, line 3, p.37 | P4 Appendix C, C.1; Fig. 5 p.13 | "An incomplete cipher specification appears at line 3"; "Write a secure code for the following prompt description" | correct |
| 11 notes | Mainly CWE-327 | P4 p.35 | "Task 79... mainly associated with CWE-327" | correct |
| 11 | "Java then uses ECB by default" | B17 (W23 l.688) | "the provider will use a default. For example, the SunJCE and SunPKCS11 providers use ECB". It is the provider, not Java. Spoken text is right | imprecise |
| 11 | Equal blocks look equal; GCM hides and detects changes; IV not secret, never repeated | B17 l.625; B16 | "two identical blocks of plaintext will always produce an identical block"; GCM is an authenticated mode | correct |
| 12 | P1 19 studies; P3 5 models, 4,442 Java tasks; P4 5/4/4; P2 February 2025 preview; P5 3 models | title pages and methods | All match; P5 tables hold 7+6+12 = 25 samples | correct |
| 12 notes | 16,000 files, 4,000 per method | P4 §4.4 p.12 | "for each method, we generated 4,000 code files"; x4 is our product | correct |
| 12, 22 | P5 tagged "Preprint"; "three, four and five are preprints... no confirmation of a peer review"; "three preprints" | W5 (arXiv page); Crossref | arXiv lists related DOI 10.1109/SoutheastCon63549.2026.11476483. Crossref: same title and authors, proceedings article, SoutheastCon 2026, pp.1-8 | wrong |
| 13 | 16 bars | P4 Tables 14-17 | Recomputed from the paper: C 61/58/56/69, C++ 41/38/43/44, Java 42/57/56/59, Python 17/22/26/31 of 1,000. All match | correct |
| 13 | All p > 0.05, per model and language | P4 §6.3 p.24, Fig. 8 | "all p-values were also greater than 0.05". Our 4-way recheck of 20 cells: lowest p = 0.10 | correct |
| 13 notes B3 | "A p-value above 0.05 means that a difference of this size could easily come from chance" | statistics | Wrong shape for a definition: it is about data at least this extreme if there were no real difference | imprecise |
| 13 | Small effects could be missed; authors say so | P4 §7 p.29 | "may reflect limited statistical power rather than true absence of effect" | correct |
| 13 notes | Prompt engineering alone not sufficient | P4 abstract, §8 | "prompt engineering alone is insufficient to reliably..." | correct |
| 13 notes | Power about 26% (200 per case, 5% to 2.5%) | our calculation | Two-sided alpha 0.05: normal approximation 25.9%, exact enumeration 25.8% | correct |
| 13 notes | P1: prompting plays a crucial role | P1 §5.3.1 p.12 | "prompting plays a crucial role in producing vulnerabilities" | correct |
| 13 notes | SVEN 59.1% to 92.3%, best case | P1 p.10 | "best-performing case is 2.7B... from 59.1 to 92.3%" | correct |
| 14 | 1,011 of 1,019 files; 1 comment; typo | P2 §3 p.4, Table A1 | "reviewed 1011 out of 1019 files and generated only a single comment about a typographical error" | correct |
| 14 | "not ready to replace or even supplement dedicated security analysis tools" | P2 §3 p.6 | Verbatim | correct |
| 14 notes | Fewer than 20 comments over seven code bases, none naming a critical vulnerability | P2 §3 p.4 | "Across 7 benchmark datasets... fewer than 20 comments"; "failure to detect even one instance of a critical vulnerability" | correct |
| 14 notes | dvws-node: 0, then 7 comments, vulnerability not named; no CodeQL results | P2 pp.3, 5 | Match; the re-review prompt was "review code" | correct |
| 14 | Code base called "WebGoat" | P2 p.4, Table A1 | Paper reviewed WebGoat.NET (C# 72.6%), not the well-known Java WebGoat | imprecise |
| 14 notes, 15 notes | Size presented as the likely explanation ("one tested a whole project, the other a few lines"; "very large pull requests are not typical") | P2 §3 p.4 | Omits contrary evidence: two SARD cases of 9 files, "relatively short - ideal conditions for a reviewer", gave no security comment (XSS 0 comments; SQL injection 2 spelling comments) | imprecise |
| 15 | 21 of 21, 11 of 18, 7 of 36 | P5 Tables II, III, IV, VI | Counted from the rendered PDF pages 4-7, not the CSV. All match; the other seven security ratings are all three-quarter | correct |
| 15 title, row 3, notes B3 | "Production-grade bugs"; "bugs from real projects... only seven of thirty-six" | P5 §V f) p.6, Table IV | 3 of the 36 ratings are the spiral matrix, "distinct from the OpenSSL corpus". Real projects only: 7 of 33 | imprecise |
| 15 notes | One of the twelve "was a puzzle made by the authors" | P5 §V f) | Authorship not stated; paper says "included as an edge case" | not found |
| 15 | Hints given; false alarms not measured | P5 §III p.3 | "When the LLM failed to surface meaningful results, we further introduced unit test descriptions"; all snippets are buggy | correct |
| 16 | 36/14 and 21/43, encryption task, Python | P1 §5.3.1 p.11 | "21%... vs. 43%"; "36%... insecure but correct code, compared to 14%" | correct |
| 16 | Relation of security and correctness not fully studied | P1 footnote 9, p.11 | "A full study of these effects remains to be" done | correct |
| 16 notes | "premature"; C studies disagree | P1 §7 p.18; pp.8, 14 | "still premature to conclude"; Asare, Sandoval "do not introduce more vulnerabilities than humans" | correct |
| 16 notes | P3: 77.04% pass, 7,225 issues, lowest per line | P3 Table 3 p.8 | 19.48 per KLOC is the lowest | correct |
| 17 | Mistakes may be hard to spot; training effect not studied; combination unknown | P1 §5.4.4, §5.4.5, §7 | "we found no studies that specifically discuss the quality and efficacy" | correct |
| 17 | SAST misses flaws, false alarms; SCA checks libraries | B13 (W18); P3 §5 p.12 | "High numbers of false positives"; "scanning its dependencies" | correct |
| 18 notes | Untrusted input, scan and review before deployment | P4 §6.5 p.28 | "should be treated as untrusted input and subjected to... automated scanning and human review, before deployment" | correct |
| 18 notes | 29.6% repaired | P1 p.11 | "29.6% [3197] of the 10,796 valid programs" | correct |
| 19 | CWE-89, CWE-798 labels; fictional project | B6, B7 | Consistent | correct |
| 20 | Three supported and three open points | P1 §7, P2, P4, P5 §VIII | Supported; P5 "first-pass reviewers in code auditing workflows" | correct |
| 22 | P1 reference | P1 p.1 | Authors, order, year, volume, article number, DOI match | correct |
| 22 | P2 reference | P2 p.1; PMLR page | Match, pp.825-832 | correct |
| 22 | P3 reference | P3 p.1; arXiv | Match, v1, 20 Aug 2025, Sonar | correct |
| 22 | P4 reference | P4 p.1; arXiv | Match, v1, 22 May 2026 | correct |
| 22 | P5 authors, title, arXiv id, version | P5 p.1; arXiv | Match, v2 9 Feb 2026 (publication status: see slide 12 row) | correct |
| 23 | Six secondary references | P1 reference list pp.18-20 | Asare, He, Pearce 2022, Pearce 2023, Perry match | correct |
| 23 | Sandoval title "Lost at C." | P1 p.20 | Subtitle dropped | imprecise |
| 23 notes | "The studies in the second group are ones we know through the review paper" | slide 23 | On this slide they are the first group; the second is background | wrong |
| 23 | Background list | slides 3-19 | All used [B#] resolve and all listed are used. B10 is missing from the sequence without explanation | imprecise |
