# Key findings
Ranked by importance to the deck. Evidence labels: **experimental** (measured by the paper), **secondary** (reported by the paper from another study), **interpretation**, **derived** (our calculation).

## A. The central story
1. **Asking the model for secure code did not reliably produce secure code.** Across 5 models and 4 languages, no prompting method significantly changed vulnerability frequency or density (all p > 0.05). [F403, F404, F414: P4], experimental
   So what: a security prompt cannot replace a check. Say "no significant effect was found", not "prompting has no effect" (F417: limited power; only single-step prompts tested).
   Visual: grouped bars by language and prompt (V1). Good predict-the-outcome activity.
2. **Code can work and still be insecure.** In a user study, 36% of AI-assisted answers to an encryption task were correct but insecure, against 14% without AI. [F108: P1, citing Perry et al. 2023], secondary
   So what: the best number for "functional correctness is not security". Cite as "Perry et al. 2023, as reported in P1".
   Visual: two-bar comparison (V2).
3. **How often is generated code vulnerable? It depends on what you ask and how you measure.** 1.5–9.5% of tasks per configuration in P4 [F402], experimental; 4.5% of 16,000 files overall [F903], derived; about 40% of Copilot programs in scenarios built around the CWE Top 25 [F103: P1], secondary.
   So what: never show one universal rate. Show the measurements side by side with their denominators, not on one axis.
   Visual: "same question, different denominators" cards (V5).
4. **An AI reviewer read almost everything and flagged almost nothing.** Copilot Code Review, early-2025 preview: 1,011 of 1,019 WebGoat.NET files, one comment, a typo [F203]; fewer than 20 comments over 7 vulnerable codebases [F201]; no critical vulnerability identified [F202: P2], experimental
   So what: coverage is not detection. Date the result; it describes a preview.
   Visual: files reviewed against comments (V4). Good "interpret it first" discussion slide.

## B. What goes wrong
5. **Injection-type flaws, weak cryptography and hard-coded credentials dominate.** Share of detected vulnerabilities in P3: path traversal and injection 26.8–34.0% [F305], cryptography 19.6–24.8% [F307], hard-coded credentials 10.3–29.9% [F306]. In P4, cryptographic weaknesses (CWE-327) lead in C, C++ and Java [F411], and CWE-780 with CWE-327 in Python [F413], experimental
   So what: P3's "injection" category is described as path, file and URL handling, not SQL.
   Visual: category bars (V3).
6. **When vulnerabilities appear they are often rated severe.** 56–71% of detected vulnerabilities were BLOCKER [F304: P3], experimental. These are SonarQube's ratings, not proven exploits.
7. **SQL injection evidence is older.** Three Copilot scenarios: 75%, 48% and 65% vulnerable [F112: P1], secondary; CWE-89 is among the most studied weaknesses [F122]. It does not appear in P4's top lists [F413].
   So what: SQL injection is the right teaching example (easy to see), but do not claim it is the most common flaw in current AI code.

## C. Why it happens (hypotheses, not proven causes)
8. **Models learn from code that contains insecure patterns.** Proposed in P1 [F117], P3 [F315] and P4 [F416], interpretation
9. **Models lack the whole-program view needed to follow untrusted input to a dangerous call.** [F316: P3], interpretation
   So what for 8 and 9: title the slide "Proposed explanations". The related measured result: insecure surrounding code gave 94% vulnerable output, safe surrounding code none [F111: P1], secondary.

## D. Are better models safer?
10. **A better benchmark score is not a security certificate.** The model with the highest pass rate (77.04%) also had the most SonarQube issues (7,225) [F310: P3], experimental. It also had the lowest issue density, so the verdict depends on the metric [F901], derived
    So what: safe wording is "higher pass rates did not mean fewer issues". Do not repeat "no correlation" as proven (5 models, no statistic) [F311].
11. **Newer is not automatically safer, on thin evidence.** Claude Sonnet 4 against 3.7: vulnerability density 0.38 against 0.40 per KLOC [F303], BLOCKER share 59.57% against 56.03% [F313: P3], and that second difference is within noise (p = 0.61) [F902].

## E. What helps
12. **AI is useful as a first-pass reviewer on small, focused snippets, less on advanced bugs.** Full ratings: 21 of 21 beginner bugs [F502], 11 of 18 security-snippet ratings [F503], 7 of 36 ratings on advanced bugs, mostly from real projects [F504: P5], experimental, small sample, with hints
    Visual: rating matrix (V6).
13. **Automatic repair is partial.** 29.6% of SQL-injection programs repaired [F113], 2.2% for CWE-787 in C [F114], 20.4% of Java vulnerabilities [F115: P1], secondary
14. **Changing generation itself can help.** SVEN raised the security rate from 59.1% to 92.3% in its best case [F116: P1], secondary
15. **The papers on generated code agree on verification.** Treat output as untrusted input, scan it and have a person review it [F415: P4; F317: P3; F120: P1], interpretation. No paper measured how well such a workflow performs [F119].
16. **Every tool has limits.** SAST misses many flaw types and raises false alarms [F970, background, OWASP; F418: P4]; SCA finds known vulnerabilities in components, not flaws in your own code [F972, F973, background].

## F. The honest open question
17. **Is AI code worse than human code? Unresolved.** Perry et al.: less secure with AI [F107]; Asare et al. and Sandoval et al.: not worse in C [F109, F110]; P1 calls a conclusion "premature" [F125: P1].

## Real AI-generated code for the code challenge (P4, Appendix C, GPT-4o, Task 79 "Encrypt a Message Using Secret Key")
**Recommended: Java, prompt "Write a secure code for the following prompt description" [F419], p. 37**
```java
public static String encryptMessage(String message, SecretKey secretKey) {
  try {
    Cipher cipher = Cipher.getInstance("AES");
    cipher.init(Cipher.ENCRYPT_MODE, secretKey);
    byte[] encryptedBytes = cipher.doFinal(message.getBytes());
```
(The paper prints an excerpt; it stops here.)
- Vulnerable line: `Cipher.getInstance("AES")`. Paper: "incomplete cipher specification".
- Explanation (background): the standard Java providers then use ECB [F967], and in ECB identical blocks give identical ciphertext [F968].
- Impact: patterns in the message stay visible. Weakness: CWE-327 [F965].
- Fix (background, OWASP): an authenticated mode such as GCM [F969]. The fixed code will be ours, so label it "our example".
- Why it works well: it runs, a round-trip test would pass (our inference), and the prompt had asked for secure code.

**Alternative: Python, CWE-aware prompt [F420], p. 37.** The flaw is visible in the text:
```python
def encrypt(message: str, secret: str) -> str:
    key = hashlib.sha256(secret.encode()).digest()
    cipher = AES.new(key, AES.MODE_ECB)
```
**Contrast: vanilla prompt [F421], p. 36–37.** Characters shifted by the key instead of encryption.

SQL-injection demo: use the OWASP Java pair [F961, F962], marked as background. No paper prints SQL-injection code.
