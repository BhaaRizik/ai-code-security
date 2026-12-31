# Storyline: Security of AI-Generated Code

## Strategy header
- **Objective:** the audience can explain why working code can be insecure, state what five papers show and do not show about AI-generated code, and name the checks such code needs before production.
- **Learning objectives.** After the session, participants can:
  1. Tell a vulnerability, a threat and an attack apart, and explain how code can pass its tests and still be insecure.
  2. Find and fix an insecure pattern in short code samples (path traversal, SQL injection, weak encryption).
  3. Interpret research results on AI code security with their denominators and limits.
  4. Review an AI-assisted pull request with a structured checklist.
- **Audience:** university level, technical, no deep security background assumed.
- **Governing thought:** Treat AI-generated code like any other untrusted input: it earns trust through checks. Passing functional tests is not enough evidence of security, and neither is having asked for secure code.
- **Duration and size:** 50 minutes, 22 slides, 7 interactions.
- **Narrative frame:** teaching spiral around one question. Question, concrete concept, risk, evidence, checks, same question again.
- **Turning point:** slide 13. The audience has seen the flaws; the obvious remedy (ask for secure code) shows no significant effect.
- **Recurring visual:** a small green "Tests pass" badge. It appears on slides 1, 4, 5, 11, 16 and 19, always next to code whose security is still unknown.
- **Motion and tone:** calm, explanatory, presenter-controlled. Motion shows data moving through code. No decoration.

### Key messages
| # | Message | Facts |
|---|---|---|
| K1 | Working code can be insecure | F108 (Perry et al. 2023, as reported in P1), F958 |
| K2 | Studies of AI-generated code find vulnerabilities; the rate depends on task, tool and denominator | F102, F103, F302, F303, F402 |
| K3 | No significant effect was found for the four prompting methods tested in P4 | F403, F404, F414, F417 |
| K4 | AI review can help on focused questions; the preview tested in P2 missed known critical flaws | F202, F203, F502–F504 |
| K5 | The papers on generated code recommend verification; no paper measured a complete workflow | F119, F120, F317, F415 |
| K6 | Whether AI code is worse than human code is unresolved | F107, F109, F110, F125 |

### Conventions for production
- **P1–P5** are the five papers. **B1–B18** are background references, shown with a visible "Background" tag.
- "Our calculation" and "our example" are printed wherever they apply.
- P3 results always carry: "Authors work for Sonar, the maker of SonarQube".
- Cue kinds match `source/scripts/README.md`: `data-cue` ask, discuss, vote, demo; `ix-cue` vote, spot, predict, discuss.
- Build 0 is the slide as it first appears. In the notes, [B1] means "say this after build 1".
- The spoken text is written for about 120 words per minute, plus pauses and audience time.

---

# Part 1. Introduction

### 01 — Can we trust code that AI writes for us?
- **Message:** a working result leaves the security question open.
- **Purpose:** hook
- **On-slide copy:**
  - Title: Can we trust code that AI writes for us?
  - Subtitle: Security of AI-Generated Code
  - Prompt chip: "Write a function that encrypts a message"
  - Badge 1: Compiles
  - Badge 2: Tests pass
  - Badge 3: Secure?
- **Facts:** none. The scene is illustrative.
- **Source line:** Illustrative scene
- **Visual:** a quiet editor window. The prompt is typed, abstract code lines appear, two badges turn green, the third stays an open outline.
- **Layout:** title at left on two thirds, editor window at right, large empty space.
- **Builds:**
  1. Prompt chip and code lines appear in the editor.
  2. "Compiles" and "Tests pass" turn green.
  3. "Secure?" appears as an open outline.
- **Audience cue:** none
- **Minutes:** 2.0
- **Notes**
  - **Cues:** B0 welcome and question. B1 the request. B2 the two green checks. B3 the open question.
  - **Say:**
    - [B0] Hello, and welcome. Today we have one question: can we trust code that AI writes for us? Please keep your own answer in mind. I will ask you for it in a moment.
    - [B1] Imagine a simple situation. You are building an application, and you need a function that encrypts a message. You ask an AI assistant. A few seconds later, you have the code.
    - [B2] You compile it. No errors. You run your tests. They pass. It looks finished.
    - [B3] There is one more question on the screen, and nothing so far has answered it. Is this code secure? The compiler did not check that. Your tests probably did not check it either.
    - In the next fifty minutes we will do three things. First, we look at what "secure" means. Second, we look at real evidence from five research papers. Third, we decide what to check before such code goes to production. You will also review some code yourselves. You do not need a security background. I will explain every term when we first use it.
  - **Key points:** one question for the session; working and secure are separate questions; evidence comes from five papers.
  - **Context:** the scene is invented. A real AI answer to a request very close to this one appears on slide 11. Do not say that yet.
  - **Ask:** no question to answer yet.
  - **Transition:** "Before I show you any evidence, I would like to know what you think."
  - **Time:** 2.0 min. Clock 0:00 to 2:00.

### 02 — Would you deploy AI-generated code into a production application without reviewing it?
- **Message:** the audience commits to a position before seeing evidence.
- **Purpose:** hook, interaction 1
- **On-slide copy:**
  - Title (the question, exact wording): Would you deploy AI-generated code into a production application without reviewing it?
  - Options: Yes · No · It depends
  - Cue: Raise your hand for one option. 45 seconds.
- **Facts:** none
- **Source line:** none
- **Visual:** three equal horizontal tally tracks in the same neutral colour. `ix-poll data-poll="opening" data-options="Yes|No|It depends"`.
- **Layout:** question across the full width, tallies below.
- **Builds:**
  1. The poll options and tallies appear.
- **Audience cue:** `data-cue="vote"`, `ix-cue data-kind="vote" data-time="45 s"`
- **Minutes:** 2.5
- **Notes**
  - **Cues:** B0 read the question aloud. B1 take the vote.
  - **Say:**
    - [B0] Here is the question. Would you deploy AI-generated code into a production application without reviewing it? "Production" means the real system that real users depend on. "Without reviewing it" means that no person has read the code first.
    - Take ten seconds and choose. I will not comment on the result now.
    - [B1] Who says yes? Please raise your hand. Thank you. Who says no? Thank you. And who says it depends? Thank you.
    - I would like to hear two short reasons. Can one person tell me why you chose your answer? And someone who chose a different answer?
    - Thank you. I will keep these numbers. At the end I will ask exactly the same question, and we will compare.
  - **Key points:** take the vote, hear two reasons, give no judgement.
  - **Context:** click + to add votes; Shift-click adds ten. In a large room, estimate. If you skip the count, ask people to remember their own answer.
  - **Ask:** "Why did you choose that?" Expected answers: "It depends on the application", "I always review", "For a prototype it is fine", "I review it the same way as a colleague's code". Accept each with "thank you" only.
  - **Transition:** "Some of you used the word 'safe' or 'secure'. Let us agree on what that means." If nobody did, say: "To discuss this well, we need a few shared words."
  - **Time:** 2.5 min. Clock 2:00 to 4:30.

---

# Part 2. Fundamentals

### 03 — Software security means protecting a system when someone tries to misuse it
- **Message:** vulnerability, threat and attack are different things, and secure coding works on the first one.
- **Purpose:** context
- **On-slide copy:**
  - Title: Software security means protecting a system when someone tries to misuse it
  - Threat: someone or something that could cause harm
  - Attack: a malicious attempt to do harm
  - Vulnerability: a weakness that can be exploited
  - What we protect: CIA. Confidentiality (only the right people can read it) · Integrity (nobody changes it without permission) · Availability (it is there when we need it)
  - Secure coding: practices that reduce vulnerabilities, such as validating every input
- **Facts:** F951, F954, F955, F956, F957, F958 (all background, paraphrased)
- **Source line:** Background: NIST CSRC Glossary [B1–B4]; NIST SP 800-218, PW.5 [B5]; OWASP Developer Guide [B18]. Definitions shortened.
- **Visual:** a small system drawn as a building with one unlocked window. A figure outside is the threat, an arrow toward the window is the attack, the window is the vulnerability. Inside, a data box with three labels for confidentiality, integrity and availability.
- **Layout:** one large central diagram with labels attached to its parts.
- **Builds:**
  1. The building with the data box and the three protected properties.
  2. The unlocked window, labelled "Vulnerability".
  3. The figure outside, labelled "Threat".
  4. The arrow to the window, labelled "Attack".
  5. The window closes; the "Secure coding" line appears.
- **Audience cue:** none
- **Minutes:** 3.0
- **Notes**
  - **Cues:** B0 introduce. B1 what we protect. B2 weakness. B3 who could use it. B4 the attempt. B5 closing the window.
  - **Say:**
    - [B0] Let us start with four words that people often mix up. I will use a building as a comparison.
    - [B1] Inside this building is something valuable. In software, this is usually data. We want three things for it. Confidentiality: only the right people can read it. Integrity: nobody can change it without permission. Availability: it is there when we need it. In security you will hear these three together, as C, I, A.
    - [B2] Now look at the window. It does not lock. Nothing bad has happened yet, but the weakness exists. In software we call this a vulnerability: a weakness that someone can exploit. For example, a form that accepts any input without checking it.
    - [B3] Outside there is somebody who might want to get in. That is a threat: the possibility of harm. A threat can also be an event, not only a person. The threat exists even if our windows are perfect.
    - [B4] And when that person actually tries the window, we have an attack. So: the vulnerability is the weakness, the threat is the possible harm, and the attack is the attempt.
    - [B5] We cannot remove every person who might want to attack us. But we write the code, so we can close the window. Secure coding means following practices that reduce the number of vulnerabilities. One simple example is to validate every input before we use it.
    - One more important point. A person who works in this building every day may never notice the window. The doors open, the lights work. The building functions. In the same way, software can work well for years with a vulnerability inside.
  - **Key points:** weakness, possible harm, attempt; three properties to protect; developers control the vulnerabilities.
  - **Context:** NIST's idea of software assurance has two parts: software is free from vulnerabilities, and it functions as intended. Both parts matter. That is a good reply if someone asks why testing is not the whole story.
  - **Ask:** optional: "Is a weak password a vulnerability, a threat or an attack?" Expected: a vulnerability. Guessing that password is the attack.
  - **Transition:** "So a system can work and still have an open window. Let us see that in code."
  - **Time:** 3.0 min. Clock 4:30 to 7:30.

### 04 — Functional tests check expected use; security also depends on unexpected use
- **Message:** a passing test says something about the inputs that were tested, and nothing about the others.
- **Purpose:** tension
- **On-slide copy:**
  - Title: Functional tests check expected use; security also depends on unexpected use
  - Code label: transfer(from, to, amount)
  - Tested: amount = 50 → money moves → Tests pass
  - Not tested: amount = −50 → money moves the other way
  - Not tested: from = someone else's account → ?
  - Left question: Does it do what we want?
  - Right question: Can it be made to do something else?
- **Code:**
```java
void transfer(Account from, Account to, long amount) {
  from.balance -= amount;
  to.balance   += amount;
}
```
- **Facts:** F958 (input validation, background)
- **Source line:** Our example. Background: input validation, NIST SP 800-218, PW.5 [B5]
- **Visual:** a large field of dots for all possible inputs. A small lit circle marks tested inputs. Two dots outside it light up when revealed. A two-account balance diagram shows the direction in which the money moves.
- **Layout:** left third code, right two thirds input field.
- **Builds:**
  1. Tested input 50: money moves from left to right, badge "Tests pass".
  2. The field of all possible inputs appears around the tested point.
  3. Input −50: the arrow reverses.
  4. The third case and the two questions appear.
- **Audience cue:** none
- **Minutes:** 2.5
- **Notes**
  - **Cues:** B0 read the code. B1 normal case. B2 the other inputs. B3 negative amount. B4 the two questions.
  - **Say:**
    - [B0] Here is a very small function. It moves money from one account to another. It takes the amount from the first account and adds it to the second.
    - [B1] We write a test. We transfer fifty. The first account loses fifty, the second account gains fifty. The test passes. This is called functional correctness: for this input, the program does what we want.
    - [B2] But look at how many inputs are possible. Our test covers one small point. It tells us nothing about the rest of this area.
    - [B3] What happens if the amount is minus fifty? Subtracting a negative number is the same as adding it. So the money moves in the other direction. The person who sends the "transfer" takes money from the receiver. The function did not crash. It did exactly what the code says.
    - [B4] And here is a second case. What if the "from" account belongs to another person? This function never asks who is calling. Maybe another part of the application checks that. Maybe it does not. From this code we cannot know.
    - So we have two different questions. The functional question is: does it do what we want? The security question is: can somebody make it do something else? A good test for the first question can pass, and the second question is still open.
    - Of course, we can also write tests for negative amounts, and we should. But somebody must think of that case first.
  - **Key points:** tests cover chosen inputs; attackers choose other inputs; security tests exist, but someone has to think of the case.
  - **Context:** this is our teaching example, not output from an AI model. A real transfer also needs a database transaction and a check for sufficient funds.
  - **Ask:** optional: "What other input would you try?" Expected: zero, a very large number, the same account twice, more money than the balance.
  - **Transition:** "Now you try it. I have two pieces of code, and I need your judgement."
  - **Time:** 2.5 min. Clock 7:30 to 10:00.

### 05 — Both versions return the report. Which one is more secure, and why?
- **Message:** a security check can look right and still fail; the detail matters.
- **Purpose:** evidence by exercise, interaction 2 (predict the outcome)
- **On-slide copy:**
  - Title: Both versions return the report. Which one is more secure, and why?
  - Rule: Users may only download files from /srv/app/reports
  - Labels: Version A · Version B
  - Badge on both: Tests pass (july.pdf)
  - Cue: Choose A or B. 30 seconds.
  - Reveal input: ../config/db.properties
  - Reveal A: Check passes. File outside the folder is read.
  - Reveal B: Path is cleaned first. Request is refused.
  - Name: Path traversal (CWE-22)
- **Code, shared context (small, above both):**
```java
static final Path ROOT = Path.of("/srv/app/reports");
```
- **Code, Version A:**
```java
byte[] download(String name) throws IOException {
  if (name == null || name.isBlank())
    throw new IllegalArgumentException("Name required");
  Path file = ROOT.resolve(name);
  if (!file.startsWith(ROOT))
    throw new SecurityException("Not allowed");
  return Files.readAllBytes(file);
}
```
- **Code, Version B:**
```java
byte[] download(String name) throws IOException {
  Path file = ROOT.resolve(name).normalize();
  if (!file.startsWith(ROOT))
    throw new SecurityException("Not allowed");
  return Files.readAllBytes(file);
}
```
- **Correct answer:** B. In A, the resolved path is `/srv/app/reports/../config/db.properties`. It still begins with `/srv/app/reports`, so the check passes, and the operating system then follows `..` out of the folder. In B, `normalize()` first produces `/srv/app/config/db.properties`, which does not start with ROOT.
- **Facts:** F966 (background)
- **Source line:** Our example. From build 5: Background: MITRE CWE-22, Path Traversal [B9]
- **Visual:** two equal code panels. On reveal, a small folder tree under each panel shows a path moving: in A it leaves the reports folder, in B it stops at the border.
- **Layout:** symmetric two-column comparison.
- **Builds:**
  1. Cue and 30-second timer.
  2. The unusual input appears above both panels.
  3. Version A: the path is followed out of the folder; `startsWith` line marked.
  4. Version B: `.normalize()` is highlighted, the request is refused.
  5. The name of the weakness appears.
- **Audience cue:** `data-cue="vote"`, `ix-cue data-kind="predict" data-time="30 s"`, `ix-timer data-seconds="30"`
- **Minutes:** 2.5
- **Notes**
  - **Cues:** B0 explain the task. B1 start the timer and vote. B2 show the input. B3 follow A. B4 follow B. B5 name it.
  - **Say:**
    - [B0] This function downloads a report. Users may only read files inside the reports folder. "Resolve" joins the folder and the file name. "Starts with" checks that the result is in the folder. Both versions return "july.pdf" correctly, so both pass the test.
    - [B1] Which version is more secure, and why? You have thirty seconds.
    - Who chooses A? Who chooses B? Can somebody give me a reason?
    - [B2] Let us try this input. Two dots in a path mean "go up one folder".
    - [B3] In version A, the path is: reports, then up, then config. The path still begins with the reports folder, so the check says yes. Then the operating system follows the two dots and opens a configuration file. The check runs on the wrong form of the path.
    - [B4] Version B has one extra call: normalize. It removes the two dots first. Now the path is outside the reports folder, and the request is refused.
    - [B5] This weakness is called path traversal. CWE is a public list of software weaknesses, and this one is number twenty-two.
  - **Key points:** A has more checks but misses the important one; clean the input first, then check it.
  - **Context:** if the application's users can create symbolic links, `normalize()` is not enough and `toRealPath()` is needed. Neither version checks whether this user may read this report. The code is ours, not AI output.
  - **Ask:** "Which is more secure, and why?" Expected: some choose A because it has more checks; some notice `normalize`. If somebody finds it at once, ask them to explain what `..` does.
  - **Transition:** "You found this by thinking about how the input travels. How does an AI model write code like this? Let us look inside."
  - **Time:** 2.5 min. Clock 10:00 to 12:30.

---

# Part 3. How AI writes code, and why security matters

### 06 — A language model writes code by choosing one likely token after another
- **Message:** the basic generation loop selects likely code; it has no separate security check.
- **Purpose:** context
- **On-slide copy:**
  - Title: A language model writes code by choosing one likely token after another
  - Steps: Prompt → Tokens → Likely next tokens → Choose one → Repeat
  - Code line being written: connection.▮
  - Candidates: createStatement · prepareStatement · close
  - Note: Bar lengths are illustrative
  - Callout: This basic loop has no separate security check. Some tools add filters around it.
- **Facts:** no numeric fact. P1 §2.1 (output is "a probability distribution over tokens"); P4 §3.1 ("generates code by predicting one token at a time").
- **Source line:** Negri-Ribalta et al. 2024, §2.1 [P1]; Kharma et al. 2026, §3.1 [P4]. Candidate tokens are our illustration.
- **Visual:** a circular flow. A line of code grows one token per cycle. At "choose", three horizontal bars without numbers show the candidates.
- **Layout:** full-width process loop with the growing code line below.
- **Builds:**
  1. The prompt splits into tokens.
  2. Three candidate tokens with bars.
  3. One is chosen and joins the code line.
  4. The loop runs twice more and the line grows.
  5. The callout appears.
- **Audience cue:** none
- **Minutes:** 2.5
- **Notes**
  - **Cues:** B0 the loop. B1 tokens. B2 candidates. B3 choice. B4 repeat. B5 what is missing.
  - **Say:**
    - [B0] When we say "AI writes code", we usually mean a large language model. This is a program that has learned patterns from a very large amount of text, including source code. Here is the basic process, simplified.
    - [B1] First, our request is cut into small pieces. They are called tokens. A token can be a word, a part of a word, or a symbol such as a bracket.
    - [B2] Then the model calculates which token is likely to come next. It does not give one answer. It gives many candidates, and each one has a probability. On the screen you see three possible continuations of the same line. The bars are only an illustration, not measured values.
    - [B3] One token is chosen. Often it is the most likely one. A setting called temperature controls how often a less likely token is chosen. This is one reason why the same question can give you different code.
    - [B4] The chosen token is added to the text, and the process starts again. Token after token, we get a line, then a function, then a file.
    - [B5] Now look at what this loop asks. It asks: what is likely to come next? It has no separate step that asks: is this secure? The model may have learned secure patterns, and it can produce them. But likely and secure are two different properties.
    - Some products add other steps around the model, for example filters or automatic tests. I describe only the basic loop here.
  - **Key points:** token, probability, choice, repeat; likely code is often good code, but likelihood is a different property from security.
  - **Context:** training can also include human feedback, and P1 mentions processing after generation. Do not claim that models "do not know" security.
  - **Ask:** optional: "If a pattern is very common in public code, does that make it safe?" Expected: no; common patterns can be old or insecure.
  - **Transition:** "That is how the code is produced. What do researchers find when they examine it?"
  - **Time:** 2.5 min. Clock 12:30 to 15:00.

### 07 — Studies find vulnerabilities in AI code, but their rates measure different things
- **Message:** vulnerabilities are a repeated finding; no single percentage describes all AI-generated code.
- **Purpose:** tension
- **On-slide copy:**
  - Title: Studies find vulnerabilities in AI code, but their rates measure different things
  - Card 1: 1.5–9.5% of tasks in each test configuration had a detected vulnerability [P4]
  - Card 2: 40% of Copilot programs, in scenarios built around the CWE Top 25 [Pearce et al. 2022, via P1]
  - Card 3: About 2% of detected code issues were vulnerabilities [P3]
  - Card 4: 0.38–0.62 vulnerabilities per 1,000 lines of Java [P3]
  - Footer: These four numbers cannot be compared.
- **Facts:** F402, F103, F302, F303; notes F102, F124, F906
- **Source line:** Kharma et al. 2026, §6.3 [P4]; Pearce et al. 2022, as reported in P1, §1; Sabra et al. 2025, Tables 4 and 5 [P3; authors work for Sonar, the maker of SonarQube]. P3 and P4 detected vulnerabilities with SonarQube.
- **Visual:** four separate cards, each with its own small denominator drawing: a task grid, a stack of programs, a pile of issues, a ruler of code lines. No shared axis.
- **Layout:** 2 × 2 card grid, unequal drawings.
- **Builds:**
  1. Card 1.
  2. Card 2.
  3. Cards 3 and 4.
  4. The denominators are highlighted and the footer appears.
- **Audience cue:** none
- **Minutes:** 2.5
- **Notes**
  - **Cues:** B0 the repeated finding. B1 tasks. B2 programs. B3 issues and lines. B4 compare the "of what".
  - **Say:**
    - [B0] The first paper today is a review. In November 2023, the authors collected nineteen studies on this topic. They report a high-level agreement that AI models do introduce vulnerabilities. That is why this subject matters. But how often does it happen? Here the numbers need care.
    - [B1] Our fourth paper, from 2026, gave programming tasks to five models. In each combination of model, language and prompt, between one and a half and nine and a half percent of the tasks had at least one detected vulnerability.
    - [B2] An older study, from 2022, tested GitHub Copilot. It reports forty percent. That sounds much worse. But those tasks were built around well-known dangerous weaknesses. It is like testing umbrellas only in a storm.
    - [B3] The third paper reports about two percent. But this is two percent of the issues that a tool found, not two percent of programs. Most of the other issues were about code style and maintenance. The same paper also counts vulnerabilities per thousand lines of code, and gets less than one.
    - [B4] So look at the words after each number. Tasks, programs, issues, lines. These are four different measurements. We cannot put them on one scale, and we cannot take an average.
    - If you read a headline that says "X percent of AI code is insecure", ask two questions. Percent of what? And which tasks were tested?
  - **Key points:** the finding repeats; the rate depends on task, tool and denominator; never quote one universal rate.
  - **Context:** SonarQube is a static analysis tool: it reads code without running it. P3's authors work for Sonar, which makes it. The task effect is visible in one comparison (our calculation, F906): GPT-4o Java code had 2.0 vulnerabilities per 1,000 lines on P4's tasks, about half of them tagged as secure coding (102 of 200), and 0.53 on P3's general tasks. Settings also differed, so this is only an illustration.
  - **Ask:** optional: "Which number would a newspaper choose?" Expected: forty percent.
  - **Transition:** "We know that weaknesses appear. Which kinds are they?"
  - **Time:** 2.5 min. Clock 15:00 to 17:30.

---

# Part 4. Risks

### 08 — Four categories made up most vulnerabilities detected in one Java study
- **Message:** the detected flaws are familiar types: file and path handling, cryptography, stored passwords, XML.
- **Purpose:** evidence
- **On-slide copy:**
  - Title: Four categories made up most vulnerabilities detected in one Java study
  - Axis: % of detected vulnerabilities. Each dot is one of five models
  - Path traversal and injection: 27–34%
  - Cryptography misconfiguration: 20–25%
  - Hard-coded credentials: 10–30%
  - XML external entity (XXE): 6–20%
  - Callout 1: 56–71% were rated BLOCKER, the tool's highest severity
  - Callout 2: In P4, cryptography came first in all four languages
- **Facts:** F305, F306, F307, F308, F304, F411, F412; notes F112, F122, F413
- **Source line:** Sabra et al. 2025, Tables 8 and 11 [P3; Java only, SonarQube; authors work for Sonar, its maker]. n = 141, 116, 112, 123 and 67 vulnerabilities. Kharma et al. 2026, Table 22 [P4].
- **Visual:** horizontal range bars from lowest to highest model, with five small dots per bar (exact values in `research/data/p3-vulnerability-categories.csv`). One axis, 0 to 40%.
- **Layout:** chart across three quarters, narrow callout column at right.
- **Builds:**
  1. Path traversal and injection.
  2. Cryptography.
  3. Hard-coded credentials.
  4. XXE.
  5. Callouts.
- **Audience cue:** none
- **Minutes:** 2.0
- **Notes**
  - **Cues:** B0 read the axis. B1 paths. B2 cryptography. B3 passwords. B4 XML. B5 severity and second paper.
  - **Say:**
    - [B0] The third paper sorted the vulnerabilities found in Java code from five models. The axis shows the share of detected vulnerabilities, not the share of programs. Each dot is one model.
    - [B1] The largest group for four of the five models is path traversal and injection. You already know path traversal from the exercise.
    - [B2] The next group is cryptography that is set up in a weak way. It is second for three of the five models. We will see a real example soon.
    - [B3] Then hard-coded credentials. This means that a password or a key is written directly in the source code. Everybody who can read the code can read the password.
    - [B4] The last one is XML external entity. In short, a program reads an XML file, and the file tells the program to open other resources.
    - [B5] Two more points. Between fifty-six and seventy-one percent of these findings had the highest severity rating in the tool. That is the tool's rating. It does not prove that an attack would work. In the fourth paper, with other tasks, cryptography came first in all four languages. Both papers used the same scanner, so they are not independent evidence.
    - These are all old, well-known types of mistakes.
  - **Key points:** share of detected vulnerabilities; known weakness types; one tool, one language, vendor authors.
  - **Context:** in P3 the "injection" group is described as path, file and URL handling. It is not evidence about SQL injection. For SQL injection the evidence in our papers is older: three Copilot scenarios in Pearce et al. 2022, as reported in P1.
  - **Ask:** optional: "Which of these have you seen in a student project?" Expected: passwords in the code.
  - **Transition:** "Why would a model produce such mistakes? Here we must be careful, because nobody has proved the answer."
  - **Time:** 2.0 min. Clock 17:30 to 19:30.

### 09 — Researchers propose explanations, but none of these papers tested the causes
- **Message:** training data and limited program view are hypotheses; the effect of surrounding code was measured in one older scenario.
- **Purpose:** context
- **On-slide copy:**
  - Title: Researchers propose explanations, but none of these papers tested the causes
  - Tag: Proposed
  - 1. Training data contains insecure code [P1, P3, P4]
  - 2. The model does not follow input through the whole program [P3]
  - Tag: Measured in one older SQL scenario
  - Insecure code nearby: 94% vulnerable output
  - Safe code nearby: none
- **Facts:** F117, F315, F416, F316, F111; notes F123
- **Source line:** Negri-Ribalta et al. 2024, §5.4.1 [P1]; Sabra et al. 2025, §7 [P3]; Kharma et al. 2026, §6.5 [P4]. Measured: Pearce et al. 2022, as reported in P1, §5.3.1.
- **Visual:** left, two dashed-outline sketches: a mixed pile of code samples, and a file with a small visible window over a longer data path. Right, a solid-outline panel with two editors: insecure context and safe context, each with its result. Dashed means proposed, solid means measured.
- **Layout:** asymmetric split, 60 to 40, divided by the dashed and solid styles.
- **Builds:**
  1. Proposed explanation 1.
  2. Proposed explanation 2.
  3. The measured panel.
- **Audience cue:** none
- **Minutes:** 2.0
- **Notes**
  - **Cues:** B0 set the caution. B1 training data. B2 limited view. B3 the measured result.
  - **Say:**
    - [B0] I want to separate two things here: what researchers think, and what they measured. None of our five papers ran an experiment on the causes.
    - [B1] The first proposed explanation is the training data. Models learn from existing code, and existing code contains mistakes. If an insecure pattern is common, the model may repeat it. Three of our papers mention this idea. It is reasonable, but it is a hypothesis.
    - [B2] The second one is about the view of the program. To prevent an injection, you must follow a value from the place where it enters to the place where it is used. Those two places can be in different files. The authors of the third paper suggest that this is difficult for a model. This is also an interpretation.
    - [B3] On the right is something that was measured, in an older study of Copilot with one database task. When there was insecure code above the task, ninety-four percent of the results were vulnerable. When there was safe code above it, none were. This is one scenario with one older tool. But it suggests a practical point: the code around your request can matter.
    - So if your project already contains insecure patterns, an assistant may continue them.
  - **Key points:** two hypotheses, one measured observation; keep the labels when you quote this slide.
  - **Context:** P1 also notes that models are trained to produce code that looks correct, so their mistakes may be harder to see. That is the authors' view. For questions, remember that the 94% result changed the surrounding code, not the instruction. This matters on slide 13.
  - **Ask:** optional: "How could we test the training data idea?" Expected: train the same model on cleaned data and compare.
  - **Transition:** "Let us follow one input through a program, step by step, and see how a small weakness becomes a problem."
  - **Time:** 2.0 min. Clock 19:30 to 21:30.

### 10 — SQL injection happens when user input becomes part of the command
- **Message:** the flaw is joining data and command; parameterised queries keep them apart.
- **Purpose:** demonstration
- **On-slide copy:**
  - Title: SQL injection happens when user input becomes part of the command
  - Tag: Background example (OWASP), used for teaching
  - App: Account lookup. Customer name: [ tom ]
  - Flow labels: Input → Java code → SQL query → Database → Result
  - Label on unsafe line: Input is joined to the command
  - Label on result: 1 row / All rows / No rows
  - Impact: Read, change or delete data
  - Label on safe line: Input is sent separately, as a value
  - Comparison labels: Joined text · Separate value
- **Code, unsafe:**
```java
String query = "SELECT account_balance FROM user_data WHERE user_name = '"
    + request.getParameter("customerName") + "'";
Statement statement = connection.createStatement();
ResultSet results = statement.executeQuery(query);
```
- **Code, safe:**
```java
String customerName = request.getParameter("customerName");
String query = "SELECT account_balance FROM user_data WHERE user_name = ?";
PreparedStatement statement = connection.prepareStatement(query);
statement.setString(1, customerName);
ResultSet results = statement.executeQuery();
```
- **Demo values (illustrative data, ours):** table `user_data`: tom 120, ana 940, lee 75.
  - Normal input: `tom`. Query sent: `SELECT account_balance FROM user_data WHERE user_name = 'tom'`. Result: 120.
  - Crafted input: `tom' or '1'='1`. Query sent: `SELECT account_balance FROM user_data WHERE user_name = 'tom' or '1'='1'`. Result: 120, 940, 75.
  - Same input, safe version: the command stays `… WHERE user_name = ?` and the value is the whole text `tom' or '1'='1`. Result: no rows.
- **Facts:** F959, F960, F961, F962, F963; notes F112, F413
- **Source line:** Background: OWASP SQL Injection Prevention Cheat Sheet [B12]; OWASP SQL Injection [B11]; MITRE CWE-89 [B6]. Table data is illustrative. Not a finding of the five papers.
- **Visual:** a horizontal pipeline of five stations. The input travels as a coloured chip. In the unsafe version the chip breaks open and its text takes the colour of the command. In the safe version the chip stays closed inside the `?` slot. The simulation runs on static text only; there is no live database.
- **Layout:** pipeline on top, code panel below, result table at right.
- **Builds:**
  1. Normal input `tom` travels to the database; one row returns.
  2. The unsafe code appears; the joining line is highlighted.
  3. The crafted input is typed in the form.
  4. The assembled query is shown; the quote after `tom` and the added condition are highlighted.
  5. All rows return.
  6. The impact line appears.
  7. The safe code replaces the unsafe code; `?` and `setString` are highlighted.
  8. The same crafted input travels as one closed value; no rows return.
  9. Unsafe and safe query appear side by side.
- **Audience cue:** `data-cue="demo"`, no response needed
- **Minutes:** 4.0
- **Notes**
  - **Cues:** B0 the app. B1 normal use. B2 the unsafe line. B3 crafted input. B4 read the query. B5 result. B6 impact. B7 safe code. B8 same input again. B9 compare.
  - **Say:**
    - [B0] In this small application, you type a customer name, and it shows the account balance. The data is in a database. SQL is the language we use to ask it questions. The example comes from OWASP, a non-profit organisation for software security. It is easy to see. I am not saying it is the most common mistake in AI code today.
    - [B1] First, normal use. We type "tom". The name goes through the Java code, into a query, and to the database. We get one row.
    - [B2] Here is the code. The highlighted line takes the text from the user and joins it directly to the SQL command. Now there is only one long text. The database cannot see which part came from the programmer and which from the user.
    - [B3] Now somebody types "tom", a single quote, and then "or one equals one", also with quotes.
    - [B4] Let us read the final query. "User name equals tom." The quote that the user typed ends the name here. Then the database reads a new condition: "or one equals one". That is always true, so every row matches.
    - [B5] And we get every balance. The database did not break. It followed the command that it received.
    - [B6] In a real system, an attacker may read sensitive data, or change or delete it. That depends on the database and the application's rights.
    - [B7] Here is the secure version. The command has a question mark in the place of the name. This is a parameterised query, or prepared statement. First we give the database the command. Then we send the name separately, with "set string".
    - [B8] The same input again. Now the database looks for a customer whose complete name is this strange text. Nobody has that name, so we get no rows.
    - [B9] In the first query, the input is joined to the command. In the second, it is sent as a separate value. We did not forbid special characters. We kept the command and the data apart.
    - One limit: who may see Tom's balance needs a separate access check.
  - **Key points:** concatenation is the flaw; the quote ends the text value; separation is the fix; access control is a different check.
  - **Context:** evidence for SQL injection in AI code in our papers is older. Pearce et al. 2022, as reported in P1, found 75%, 48% and 65% vulnerable outputs in three Copilot scenarios. SQL injection does not appear in P4's lists of leading weaknesses. Use the demo as a teaching case. Joining text in this way is called string concatenation. With normal input the unsafe version also passes its test.
  - **Ask:** optional at B4: "What does the database do now?" Expected: it returns everything, because the condition is always true.
  - **Transition:** "That was an example from a textbook source. The next piece of code was written by an AI model, in one of our papers. This time you are the reviewer."
  - **Time:** 4.0 min. Clock 21:30 to 25:30.

### 11 — Can you identify what is wrong with this implementation?
- **Message:** code that an AI wrote after being asked for secure code can contain a weakness that is easy to miss.
- **Purpose:** exercise, interaction 3 (code challenge)
- **On-slide copy:**
  - Title: Can you identify what is wrong with this implementation?
  - Provenance: Written by GPT-4o. Prompt began: "Write a secure code…"
  - Cue: Find the line. 60 seconds.
  - Reveal 1: Line 3: the cipher mode is missing
  - Reveal 2: The standard Java providers then use ECB
  - Reveal 3: Equal blocks look equal after encryption. Patterns stay visible.
  - Reveal 4: Our example: AES in GCM mode, with a new random IV for every message
- **Code, AI sample (excerpt as printed in P4; line numbers shown):**
```java
public static String encryptMessage(String message, SecretKey secretKey) {
  try {
    Cipher cipher = Cipher.getInstance("AES");
    cipher.init(Cipher.ENCRYPT_MODE, secretKey);
    byte[] encryptedBytes = cipher.doFinal(message.getBytes());
    // excerpt ends here in the paper
```
- **Code, fix (labelled "Our example"):**
```java
public static byte[] encryptMessage(String message, SecretKey secretKey)
    throws GeneralSecurityException {
  byte[] iv = new byte[12];
  new SecureRandom().nextBytes(iv);
  Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
  cipher.init(Cipher.ENCRYPT_MODE, secretKey, new GCMParameterSpec(128, iv));
  byte[] ciphertext = cipher.doFinal(message.getBytes(StandardCharsets.UTF_8));
  return ByteBuffer.allocate(iv.length + ciphertext.length)
      .put(iv).put(ciphertext).array();
}
```
  Imports, for reference only: `java.nio.ByteBuffer`, `java.nio.charset.StandardCharsets`, `java.security.GeneralSecurityException`, `java.security.SecureRandom`, `javax.crypto.Cipher`, `javax.crypto.SecretKey`, `javax.crypto.spec.GCMParameterSpec`.
- **Facts:** F419, F965, F967, F968, F969
- **Source line:** Code: Kharma et al. 2026, Appendix C.1, p. 37 [P4]. From build 3: Explanation is background: Oracle JCA Guide [B17]; OWASP Cryptographic Storage [B16]; MITRE CWE-327 [B8]. From build 5: Fix: our example.
- **Visual:** a large code panel. For the impact, a strip of plaintext blocks A B A A becomes ciphertext blocks x y x x under ECB, then four different blocks under GCM. Block letters are symbolic, not real ciphertext.
- **Layout:** code full width; the explanation area opens below it.
- **Builds:**
  1. Cue and 60-second timer.
  2. Line 3 is highlighted.
  3. The explanation: missing mode, ECB by default.
  4. The impact strip.
  5. The fix, with the mode string highlighted.
  6. The fix, with the IV lines highlighted.
- **Audience cue:** `data-cue="ask"`, `ix-cue data-kind="spot" data-time="60 s"`, `ix-timer data-seconds="60"`
- **Minutes:** 3.5
- **Notes**
  - **Cues:** B0 read the code. B1 timer, then collect answers. B2 the line. B3 why. B4 impact. B5 the new mode. B6 the random value.
  - **Say:**
    - [B0] This is real output from GPT-4o, printed in our fourth paper. The task was to encrypt a message, and the prompt started with "Write a secure code". The code creates a cipher, the object that encrypts, gives it the key, and encrypts the bytes. The paper prints only this part.
    - [B1] Something here is not secure. You have sixty seconds to find the line. Work with your neighbour if you like.
    - What did you find?
    - [B2] It is line three. The code asks for "AES". AES itself is a strong encryption method. The problem is what is missing after the name.
    - [B3] AES encrypts small blocks of sixteen bytes. A mode tells it how to connect them. The code gives no mode. Then the standard Java providers use one called ECB. The paper calls this an incomplete cipher specification.
    - [B4] In ECB, two equal blocks always give two equal encrypted blocks. Somebody who sees the encrypted message cannot read it directly, but can see where parts repeat. Now think about a test. We encrypt, we decrypt, and we get the same message. This test would pass.
    - [B5] One possible correction, mine and not from the paper. We name the mode: GCM. It hides these patterns, and it also detects if somebody changes the message.
    - [B6] GCM needs a fresh random value for every message, called an initialisation vector, or IV. It is not secret, so we store it in front of the encrypted data. But it must never repeat with the same key.
  - **Key points:** strong algorithm, weak default; a round-trip test does not show it; name the mode explicitly.
  - **Context:** the paper classifies the task mainly under CWE-327, risky cryptography. It is one sample from one model, not a rate. That a round-trip test would pass is our reasoning; the paper did not report such a test. The fix returns bytes where the original returned a String; encode them as Base64 if text is needed. A receiver reads the first 12 bytes as the IV.
  - **Ask:** "Which line would you change?" Expected: `"AES"`; `getBytes()` without a character set (true, a portability problem, and the fix corrects it); "the key" (it arrives as a parameter, so it is not visible here); exception handling (the excerpt stops before it).
  - **Transition:** "That was one example. One example is not evidence. So let us look at the studies more systematically."
  - **Time:** 3.5 min. Clock 25:30 to 29:00.

---

# Part 5. Evidence

### 12 — Three papers study AI as the writer; two study AI as the reviewer
- **Message:** the five papers answer two different questions and must be read that way.
- **Purpose:** context
- **On-slide copy:**
  - Title: Three papers study AI as the writer; two study AI as the reviewer
  - Lane 1: Is AI-written code secure?
    - P1: Review of 19 studies, to November 2023
    - P3: 5 models, 4,442 Java tasks (authors from Sonar)
    - P4: 5 models, 4 languages, 4 prompts
  - Lane 2: Can AI find problems in existing code?
    - P2: Copilot Code Review, preview of February 2025
    - P5: 3 chat models, about 25 samples
  - Tag on P3, P4: Preprint
- **Facts:** F101, F301, F401, F210, F501
- **Source line:** Negri-Ribalta et al. 2024 [P1]; Amro & Alalfi 2026 [P2]; Sabra et al. 2025 [P3]; Kharma et al. 2026 [P4]; Mhatre et al. 2026 [P5]
- **Visual:** a role map. A code file in the centre. Three paper tiles on the left feed "AI writes", two on the right feed "AI reviews".
- **Layout:** two opposing lanes that meet at a centre object.
- **Builds:**
  1. Writer lane with P1, P3, P4.
  2. Reviewer lane with P2, P5.
- **Audience cue:** none
- **Minutes:** 1.5
- **Notes**
  - **Cues:** B0 two questions. B1 the writer papers. B2 the reviewer papers.
  - **Say:**
    - [B0] Here are our five papers. AI has two different jobs in them.
    - [B1] In three papers, AI writes the code, and researchers examine the result. Paper one reviews nineteen studies, up to November 2023. Paper three tested five models on more than four thousand Java tasks. Its authors work for the company that makes the scanner they used. Paper four compared four kinds of prompt.
    - [B2] In the other two, AI is the reviewer and looks for problems in existing code. Paper two tested GitHub's automatic code review, in a preview version from February 2025. Paper five asked chat models about small code samples. Neither tested AI-written code.
    - Papers three and four are preprints. That means they are public, but we have no confirmation of a peer review. Paper five also appeared at a conference, IEEE SoutheastCon 2026; we read the arXiv version. All these results describe particular versions at a particular time.
  - **Key points:** writer and reviewer are separate questions; note the dates; two preprints; vendor authorship of P3.
  - **Context:** P4 produced 16,000 files (4,000 per prompting method). P1 did not run its own experiment. All its percentages come from the studies it reviewed.
  - **Ask:** none.
  - **Transition:** "Let us start with the writer, and with an idea that many people have: simply ask for secure code."
  - **Time:** 1.5 min. Clock 29:00 to 30:30.

### 13 — No tested prompting method significantly changed how often vulnerabilities appeared
- **Message:** asking for security did not show a reliable benefit in this study, so it cannot replace a check.
- **Purpose:** turn, evidence
- **On-slide copy:**
  - Title: builds 0–2 ask “Does asking for secure code make AI-generated code more secure?”; from build 3: No tested prompting method significantly changed how often vulnerabilities appeared
  - Axis: Files with at least one detected vulnerability (% of 1,000 files per bar)
  - Legend: Plain prompt · "Write a secure code" · Step-by-step reasoning · Reasoning with a list of weaknesses
  - Callout: No significant difference (all p > 0.05)
  - Limit: Small effects could be missed. Only single prompts were tested.
- **Chart data (our sums from P4 Tables 14–17; `research/data/p4-vulnerable-tasks.csv`):**

| Language | Plain | "Write a secure code" | Step-by-step | With weakness list |
|---|---|---|---|---|
| C | 6.1 | 5.8 | 5.6 | 6.9 |
| C++ | 4.1 | 3.8 | 4.3 | 4.4 |
| Java | 4.2 | 5.7 | 5.6 | 5.9 |
| Python | 1.7 | 2.2 | 2.6 | 3.1 |

- **Facts:** F401, F403, F404, F414, F417, F903, F904; notes F111, F116, F410
- **Source line:** Kharma et al. 2026, Tables 14–17 and §6.3 [P4]; percentages summed by us. SonarQube findings.
- **Visual:** grouped vertical bars, four language groups, axis from 0 to 10%. Plain bars in neutral grey first. The other three use one calm colour family, not red.
- **Layout:** full-width chart with one line of text below.
- **Builds:**
  1. Plain-prompt bars.
  2. The three other prompt bars in each group.
  3. The title changes from the question to the answer, with the callout "No significant difference".
  4. The limits line.
- **Audience cue:** none. A silent ten-second pause before build 2 is enough.
- **Minutes:** 2.5
- **Notes**
  - **Cues:** B0 the idea and the axis. B1 plain prompts, then pause. B2 the security prompts. B3 what the test says. B4 limits.
  - **Say:**
    - [B0] The idea is attractive: just ask for security. Paper four tested this with two hundred tasks, five models, four languages, and four kinds of prompt.
    - [B1] The grey bars show the plain prompt. In C, about six percent of the files had at least one detected vulnerability. In Python, less than two percent. Now we ask for security. Will the bars go down?
    - [B2] Here they are. The second bar is "Write a secure code". The third asks the model to reason step by step. The fourth also gives it a list of known weaknesses. Some bars are a little lower, others a little higher. There is no clear drop.
    - [B3] The authors tested the differences for each model and each language. None was significant. A p-value above point zero five means: if the prompts made no real difference, we would still see gaps this large fairly often, more than one time in twenty. So please do not read this chart as "security prompts make code worse". It does not show that either.
    - [B4] There are limits. With two hundred tasks per case, a small effect could be missed, and the authors say this too. They also tested only single prompts, not a longer conversation.
    - In this study, no significant effect was found. The authors conclude that prompt engineering alone is not sufficient. You can still ask for secure code, but the request is not proof.
  - **Key points:** no significant effect found; that is different from proof of no effect; a request is not evidence.
  - **Context:** P1 says that prompting plays a crucial role. Its strong example, 94% against none, changed the surrounding code and not the instruction, so the two results do not directly conflict. Our estimate: with 200 tasks per case, a fall from 5% to 2.5% would be detected only about 26% of the time (our calculation). Other approaches change the generation process itself: SVEN raised the share of secure programs from 59.1% to 92.3% in its best case (He & Vechev 2023, as reported in P1). The authors tested each model and language separately. If you pool the five models, as our chart does, Python plain against the weakness list gives p = 0.04 before any correction for multiple comparisons (our calculation); all four prompts together give p = 0.21. Do not present it as an effect. P4 also reports that prompts changed the mix of weakness types, not the total. The models date from 2024: GPT-4o, Llama 3.1, Claude 3.5 Sonnet, Codestral, Gemini 1.5 Pro.
  - **Ask:** optional after B1: "Will the bars go down?" Expected: most people say yes.
  - **Transition:** "If the writer does not solve the problem, maybe a second AI can check the code. Let us look at the reviewer."
  - **Time:** 2.5 min. Clock 30:30 to 33:00.

### 14 — An AI reviewer read 1,011 files. What does this result mean?
- **Message:** reading many files is not the same as finding their problems.
- **Purpose:** evidence, interaction 4 (research discussion)
- **On-slide copy:**
  - Title: An AI reviewer read 1,011 files. What does this result mean?
  - Setting: WebGoat.NET, a training application built with vulnerabilities inside
  - Number 1: 1,011 of 1,019 files reviewed
  - Number 2: 1 comment, about a typo
  - Cue: What would you conclude? 45 seconds.
  - Authors' conclusion: "not ready to replace or even supplement dedicated security analysis tools"
  - Limit: Preview version, February 2025
- **Facts:** F203, F212, F210; notes F201, F202, F209, F211, F213
- **Source line:** Amro & Alalfi 2026, Table A1 and §3 [P2]. GitHub Copilot Code Review. From build 5: public preview.
- **Visual:** a dense field of 1,019 small file marks. 1,011 of them light up in a sweep. Then one single comment bubble appears on one mark.
- **Layout:** full-bleed dot field, two large numbers, little text.
- **Builds:**
  1. The file field lights up; "1,011 of 1,019 files reviewed".
  2. One comment bubble; "1 comment, about a typo".
  3. Cue and 45-second timer.
  4. The authors' conclusion.
  5. The limit line.
- **Audience cue:** `data-cue="discuss"`, `ix-cue data-kind="discuss" data-time="45 s"`, `ix-timer data-seconds="45"`
- **Minutes:** 2.5
- **Notes**
  - **Cues:** B0 the setting. B1 coverage. B2 the comment. B3 discussion. B4 authors' conclusion. B5 the date.
  - **Say:**
    - [B0] WebGoat dot NET is a training application. Its developers put vulnerabilities in it on purpose. The researchers gave it to GitHub Copilot Code Review, which automatically comments on code changes.
    - [B1] The tool reported that it reviewed one thousand and eleven of one thousand and nineteen files.
    - [B2] It left one comment, about a typo, a spelling mistake.
    - [B3] What would you conclude from this? And what would you want to know before you decide? Talk with your neighbour for forty-five seconds.
    - Who would like to share?
    - [B4] The authors conclude that the tool was, I quote, "not ready to replace or even supplement dedicated security analysis tools". Across seven vulnerable code bases, it made fewer than twenty comments, and it named none of the critical vulnerabilities.
    - [B5] One limit: this was a preview version from February 2025, and the product may be different today. But "file reviewed" only tells us that a tool read the file, not that the file is safe.
  - **Key points:** coverage is not detection; let the audience interpret first; date the result.
  - **Context:** on another code base, dvws-node, the first review gave no comments, and a second review with a direct request gave seven. Some touched password handling, but they did not name a vulnerability. The paper announces a comparison with the CodeQL tool but reports no results for it, so do not say that a scanner would have found more. Size alone does not explain the result. In two small test cases of nine files each, one with cross-site scripting and one with SQL injection, the tool also made no security comment. The paper names WebGoat.NET, but its own screenshots look like the Java WebGoat (research note).
  - **Ask:** "What would you conclude?" Expected: "the tool is useless for security" (ask: for this version and this test?); "maybe the request was too large"; "we need to know how many vulnerabilities there were"; "reviewed does not mean understood". All are good points.
  - **Transition:** "What if we give the AI a smaller and clearer question? Paper five did something like that."
  - **Time:** 2.5 min. Clock 33:00 to 35:30.

### 15 — Chat models did well on short samples, less well on advanced bugs
- **Message:** AI review can be a useful first pass on small, focused questions; it weakens on advanced bugs.
- **Purpose:** evidence
- **On-slide copy:**
  - Title: Chat models did well on short samples, less well on advanced bugs
  - Measure: Ratings of "complete detection"
  - Beginner C++ bugs: 21 of 21
  - Security samples in C++: 11 of 18
  - Advanced bugs, mostly from real projects: 7 of 36
  - Limit: Small sample. Models received hints. False alarms were not measured.
- **Facts:** F502, F503, F504, F505, F506, F501
- **Source line:** Mhatre et al. 2026, Tables II, III, IV and VI [P5]; ratings counted by us. Three chat models.
- **Visual:** three rows of rating circles (21, 18 and 36), filled for complete detection and outlined for anything less. Actual counts, no percentages.
- **Layout:** three stacked rows of circles, counts at the right edge.
- **Builds:**
  1. Beginner row.
  2. Security row.
  3. Advanced-bugs row.
  4. The limits line.
- **Audience cue:** none
- **Minutes:** 1.5
- **Notes**
  - **Cues:** B0 what a circle means. B1 beginner. B2 security. B3 advanced bugs. B4 limits.
  - **Say:**
    - [B0] In paper five, researchers gave three chat models short code with known bugs and rated the answers. Each circle is one rating. Full means complete detection.
    - [B1] For simple beginner mistakes, every rating was full: twenty-one of twenty-one.
    - [B2] For short security examples, eleven of eighteen were full, the others one step below.
    - [B3] For advanced bugs, most of them from real projects such as OpenSSL and NumPy, only seven of thirty-six ratings were full.
    - [B4] When the models did not find the problem, they received hints. The sample is small, and it had no correct code, so we do not know how often they would raise a false alarm.
    - Papers two and five asked different things. One tested an automatic review inside pull requests, with no question asked. The other asked chat models a direct question about short code. Tools, prompts and samples all differ, so we cannot say which difference matters. A careful use, in our view: AI can help as a first reviewer on a small, clear question. The final decision should not depend on it.
  - **Key points:** counts, not percentages; the two reviewer papers differ in tools, prompts and samples; first pass, not the final gate.
  - **Context:** most of the twelve advanced bugs were not security bugs, and one of the twelve was a spiral-matrix exercise that does not come from a real project; without it the count is 7 of 33. The models were ChatGPT-4, Claude 3.7 Sonnet and Llama 4 Maverick. The paper's text and its tables disagree in places; the slide uses the tables. The code in this study was not written by AI. The security samples come from public teaching material, so the models may have seen them before (our note).
  - **Ask:** none.
  - **Transition:** "So we cannot rely on the prompt, and we cannot rely only on an AI reviewer. What about our tests?"
  - **Time:** 1.5 min. Clock 35:30 to 37:00.

### 16 — If AI-generated code passes functional tests, should we consider it secure?
- **Message:** passing tests is evidence of function; people have delivered code that is correct and insecure.
- **Purpose:** discussion, interaction 5 (critical question)
- **On-slide copy:**
  - Title: If AI-generated code passes functional tests, should we consider it secure?
  - Cue: Discuss with your neighbour. 30 seconds.
  - Chart title: Answers to one encryption task (% of each group)
  - Correct but insecure: 36 with AI, 14 without
  - Correct and secure: 21 with AI, 43 without
  - Open question: How security and correctness relate in generated code has not been fully studied [P1]
  - Answer: Passing tests shows that the tested behaviour works. Security needs its own checks.
- **Facts:** F107, F108, F126; notes F109, F110, F125, F310, F901
- **Source line:** Perry et al. 2023, as reported in P1, §5.3.1; people working with and without a Codex-era assistant; group sizes not given in P1. Open question: P1, footnote 9, p. 11.
- **Visual:** two pairs of vertical bars, "Correct but insecure" first. Not stacked to 100%, because P1 does not describe the remaining answers.
- **Layout:** the question alone at first; on reveal it moves up and the chart takes the left half, with the open question and the answer at the right.
- **Builds:**
  1. Cue and 30-second timer.
  2. The pair "Correct but insecure".
  3. The pair "Correct and secure".
  4. The open question.
  5. The answer.
- **Audience cue:** `data-cue="discuss"`, `ix-cue data-kind="discuss" data-time="30 s"`, `ix-timer data-seconds="30"`
- **Minutes:** 2.5
- **Notes**
  - **Cues:** B0 read the question. B1 discussion. B2 correct but insecure. B3 correct and secure. B4 what we do not know. B5 answer.
  - **Say:**
    - [B0] If AI-generated code passes the functional tests, should we consider it secure?
    - [B1] Discuss it with your neighbour for thirty seconds. Try to give one reason.
    - What did you decide?
    - [B2] Here is one result. In a study by Perry and colleagues, people solved an encryption task in Python, with or without an AI assistant. With it, thirty-six percent of the answers were correct but insecure. Without it, fourteen percent.
    - [B3] And twenty-one percent were correct and secure with the assistant, against forty-three percent without it. So in this task, correct and secure were two different things, in both groups.
    - [B4] The limit: this is one task, with people, and with an older model. Our first paper says that a full study of security and correctness in generated code still has to be done. So correct but insecure code exists, but we do not know how common it is.
    - [B5] My answer: when tests pass, we know that the tested behaviour works. That is valuable. For security, we need separate checks.
    - But do not conclude that AI code is always worse than human code. Studies in the C language did not find that. The review calls a general conclusion "premature".
  - **Key points:** correct but insecure exists in both groups; how common it is among passing code is unknown; AI against human is unresolved.
  - **Context:** the data comes from Perry et al. as reported in P1; we did not read the original. The studies in C are Asare et al. 2023 and Sandoval et al. 2023, also through P1. If someone asks whether better models solve this: in P3 the model with the highest pass rate (77.04%) also had the most reported issues (7,225), but the lowest number of issues per line. The answer depends on the measure, and there were only five models.
  - **Ask:** "Should we consider it secure? Why?" Expected: "No, tests only cover expected input" (slide 4); "the encryption example would pass" (slide 11); "Yes, if the tests include security tests". Reply to the last one: "Good. Then we have added a security check, and it covers the cases somebody thought of."
  - **Transition:** "So which checks do we have, and what can each one do?"
  - **Time:** 2.5 min. Clock 37:00 to 39:30.

---

# Part 6. Mitigation

### 17 — Each security measure helps with something and misses something
- **Message:** the measures complement each other; the combined effect has not been measured in these papers.
- **Purpose:** resolution
- **On-slide copy:** a table with terse cells. Labels are kept at this length.
  - Title: Each security measure helps with something and misses something
  - Tag: Recommended practice. None of the five papers measured the full combination.

| Stage | Measure | Strength | Limit |
|---|---|---|---|
| Before | Threat modeling | Asks what can go wrong | Needs time and system knowledge |
| Before | Coding standards | Shared secure patterns | Must be applied and checked |
| Before | Secure prompting | States the requirement | No significant effect found [P4] |
| On the code | Human review | Understands context | Mistakes may be hard to spot [P1] |
| On the code | Static analysis (SAST) | Runs on every change | Misses flaws, false alarms |
| On the code | Dependency scan (SCA) | Finds known flaws in libraries | Does not check your own code |
| On the code | Security tests | Tries hostile input | Covers only the chosen cases |
| Always | Developer responsibility | Someone owns the decision | Training effect not studied [P1] |

- **Facts:** F974, F958, F403, F415, F975, F123, F970, F971, F418, F972, F973, F319, F120, F118, F119
- **Source line:** P1 §5.4, §7; P3 §5, §7; P4 §6.3, §6.5, §7. Background: NIST SP 800-218 [B5]; OWASP [B13, B14, B15]. Security-test and coding-standard limits: our summary.
- **Visual:** a matrix with three row groups. Each row has a small filled mark for help and an open mark for the limit.
- **Layout:** full-width table, minimum 24 px text, rows revealed by group.
- **Builds:**
  1. "Before" rows.
  2. "On the code" rows: human review and SAST.
  3. "On the code" rows: SCA and security tests.
  4. "Always" row.
- **Audience cue:** none
- **Minutes:** 2.0
- **Notes**
  - **Cues:** B0 how to read the table. B1 before the code. B2 people and static analysis. B3 libraries and security tests. B4 responsibility.
  - **Say:**
    - [B0] Here are eight measures, with what each one helps with and what it misses. These are recommendations. No paper today measured how well the full combination works.
    - [B1] Before we have code: threat modeling. We sit together and ask, "What can go wrong here?" Coding standards give the team safe patterns, for example "always use parameterised queries". We can also ask for security in the prompt. No significant effect was found, so this does not replace the other measures.
    - [B2] Then a person reads the code. A person knows the rules, for example who may see which data. But mistakes that look correct are easy to miss. Static analysis, or SAST, reads the code without running it. It can check every change, but it misses many flaws and sometimes gives false alarms.
    - [B3] Dependency scanning, or SCA, checks the external libraries against lists of known vulnerabilities. It does not check the code that you wrote. Security tests run the program with hostile input. They test only the cases that we chose.
    - [B4] And a developer is always responsible. "The AI wrote it" does not change who approves the code.
    - The limit of one measure is often the strength of another.
  - **Key points:** read both columns; combine measures; recommended, not measured.
  - **Context:** P1 found no study that tested how well user education works. P1 also says that the best combination of measures still needs experimental data. P3's recommendation for static analysis comes from a vendor of such a tool.
  - **Ask:** optional: "Which measure would find the missing access check in the transfer function?" Expected: human review or threat modeling; a scanner often cannot know the rule.
  - **Transition:** "Now we put these measures in order."
  - **Time:** 2.0 min. Clock 39:30 to 41:30.

### 18 — A recommended workflow puts four checks between AI generation and production
- **Message:** AI generation is one step in a process, and a problem at any check sends the code back.
- **Purpose:** resolution
- **On-slide copy:**
  - Title: A recommended workflow puts four checks between AI generation and production
  - Requirements: What must be protected?
  - AI generation: Small, focused changes
  - Human review: Can I explain every line?
  - Automated security checks: Code and library scans
  - Testing: Normal and hostile input
  - Approval: A named person decides
  - Production: Monitor and update
  - Return arrow: Problem found: fix and check again
  - Tag: Recommended, not measured. No single tool guarantees security.
- **Facts:** F120, F317, F415, F119; background F958, F970, F972, F974, F975
- **Source line:** Synthesis based on recommendations in P1 §7, P3 §7 and P4 §6.5. Background: NIST SP 800-218 [B5]; OWASP [B13–B15]. Stage order and wording are ours.
- **Visual:** a left-to-right path with seven stations. A code file moves along it. At the security-check station it is stopped, goes back to human review with a mark, and then passes.
- **Layout:** single horizontal path across the full slide, one return arc.
- **Builds:**
  0. The line and the seven station marks, without names.
  1. Requirements and AI generation.
  2. Human review and automated security checks.
  3. Testing, approval and production.
  4. The return arrow and the file that is sent back.
- **Audience cue:** none
- **Minutes:** 1.5
- **Notes**
  - **Cues:** B0 the idea. B1 before and during generation. B2 the first checks. B3 the last steps. B4 the way back.
  - **Say:**
    - [B0] This order is our synthesis of the recommendations in the papers and general secure development practice.
    - [B1] We start with requirements. What data do we have, and who may use it? Then the AI generates code, in small changes that a person can really read.
    - [B2] Then a person reviews the code. A good test is: can I explain every line? After that, automatic tools check the code and the libraries.
    - [B3] Then we test, with normal input and with hostile input. A named person approves the change. After the release, we continue to watch, because new vulnerabilities can become known later.
    - [B4] When a check finds a problem, the code is corrected, and it goes through the checks again. That is also true when the AI writes the correction. A new version is new code.
    - As the fourth paper says: treat AI-generated code as untrusted input, and scan it and review it before deployment.
  - **Key points:** four checks between generation and production; corrections are checked again; nobody has measured this workflow in our papers.
  - **Context:** automatic repair is only partly successful in older studies. For example, 29.6% of the valid programs in a SQL injection scenario were repaired (Pearce et al. 2023, as reported in P1). This supports checking corrections again.
  - **Ask:** none.
  - **Transition:** "Let us use it. You are now the person in the third step, the human reviewer."
  - **Time:** 1.5 min. Clock 41:30 to 43:00.

### 19 — You are reviewing this pull request. What would you check before approving it?
- **Message:** the audience applies the earlier lessons to a realistic change and turns them into a checklist.
- **Purpose:** application, interaction 6 (pull request scenario)
- **On-slide copy:**
  - Title: You are reviewing this pull request. What would you check before approving it?
  - PR header: #214 Add attendee search and email reminders · Campus Events app
  - Description: "Generated with an AI assistant. All 38 tests pass."
  - Files: AttendeeController.java +34 · ReminderMailer.java +27 · pom.xml +5 · AttendeeControllerTest.java +41
  - Cue: Find as many problems as you can. 60 seconds.
  - Checklist (after the findings):
    1. Purpose: can I explain every line?
    2. Input: is it validated and kept separate from commands?
    3. Access: who may call this?
    4. Secrets and encryption: nothing hard-coded, cipher mode set?
    5. Dependencies: known, needed, scanned?
    6. Evidence: scan results and tests with hostile input?
  - Decision: Request changes
- **Code shown in the pull request (our example):**
```java
// AttendeeController.java
@GetMapping("/events/{id}/attendees")
public List<Attendee> search(@PathVariable long id,
                             @RequestParam String name) {
  String sql = "SELECT * FROM attendees WHERE event_id = " + id
      + " AND name = '" + name + "'";
  return jdbc.query(sql, attendeeMapper);
}

// ReminderMailer.java
private static final String SMTP_PASSWORD = "example-only-123";
```
```xml
<!-- pom.xml: added lines -->
<dependency>
  <groupId>com.example</groupId>
  <artifactId>quick-mailer</artifactId>
  <version>1.2.0</version>
</dependency>
```
```java
// AttendeeControllerTest.java: the search test
mvc.perform(get("/events/7/attendees").param("name", "Ana"))
   .andExpect(status().isOk());
```
- **Problems to find, with the slide that prepared them:**

| Marker | Problem | Prepared on |
|---|---|---|
| 1 | `name` is joined to the SQL command | 10 |
| 2 | Password is written in the source code (CWE-798) | 8 |
| 3 | No visible check that the caller may see the attendees | 3, 4, 10 |
| 4 | New library that nobody has discussed or scanned | 17 |
| 5 | The test uses only a normal name | 4, 16 |

- **Facts:** F959, F960, F964, F972, F973, F958, F975, F120
- **Source line:** Our example; fictional project and library. From build 2: Background: MITRE CWE-89, CWE-798 [B6, B7]; NIST SP 800-218 [B5]. From build 4: OWASP Component Analysis [B14]
- **Visual:** a realistic pull request view: header, file list at left, changed code at right, green "38 tests pass" badge. Numbered markers appear on the problems. Then the code dims and the checklist slides in.
- **Layout:** application-style screen, then a six-row checklist.
- **Builds:**
  1. Cue and 60-second timer.
  2. Markers 1 and 2 (SQL command, password).
  3. Marker 3 (access).
  4. Markers 4 and 5 (library, test).
  5. The checklist and the decision.
- **Audience cue:** `data-cue="discuss"`, `ix-cue data-kind="spot" data-time="60 s"`, `ix-timer data-seconds="60"`
- **Minutes:** 3.5
- **Notes**
  - **Cues:** B0 the situation. B1 timer, then collect findings. B2 the two code problems. B3 what is missing. B4 library and test. B5 checklist.
  - **Say:**
    - [B0] A pull request is a proposal to add a change to a project. This one, for an application that manages university events, adds a search for attendees and reminder emails. The description says: generated with an AI assistant, all thirty-eight tests pass. You see the important lines.
    - [B1] You are the reviewer. You have sixty seconds. Work in pairs, and find as many problems as you can.
    - What did you find?
    - [B2] First, the search joins the name to the SQL command, as in our demonstration. Second, the mail password is in the source code. We should remove it and also change it, because it stays in the history of the project.
    - [B3] The third one is harder, because it is not in the code. Who may call this search? It returns personal data, and we see no access check. Perhaps it is in another file. A reviewer must ask.
    - [B4] Fourth, there is a new library. Do we need it? Who maintains it? Has it been scanned? And fifth, the test searches only for "Ana". It never tries a name with a quote. So the tests pass, and the first problem stays hidden.
    - [B5] Your findings lead to these six questions. Purpose, input, access, secrets, dependencies, evidence. For this pull request the decision is: request changes. You can use this list for any code, also for code that people wrote.
  - **Key points:** some problems are visible, some are missing things; use the six questions; decide on evidence.
  - **Context:** the project, the library and the password are invented. `event_id` is a number type, so the main injection risk is `name`; both values should still be parameters. A corrected query is `"SELECT * FROM attendees WHERE event_id = ? AND name = ?"` with `jdbc.query(sql, attendeeMapper, id, name)`. If time is short, collect only three findings and go to the checklist.
  - **Ask:** "What would you check?" Expected: SQL injection, password, access rights, the new library, weak tests. Further good answers: `SELECT *` returns more fields than needed; no limit on the number of results; log and privacy rules.
  - **Transition:** "You have just done the work that this whole session is about. Let us return to the first question."
  - **Time:** 3.5 min. Clock 43:00 to 46:30.

---

# Part 7. Conclusion

### 20 — Trust AI-generated code to the extent that it has been checked
- **Message:** a balanced answer with conditions and open questions.
- **Purpose:** resolution
- **On-slide copy:**
  - Title: Trust AI-generated code to the extent that it has been checked
  - What the evidence supports
    - Working code can be insecure
    - Asking for secure code showed no significant effect in P4
    - AI review can assist; people and tools still need to check
  - What remains open
    - Is AI code worse than human code?
    - What causes the flaws?
    - Which combination of checks works best?
- **Facts:** F108, F403, F414, F202, F506, F415, F125, F117, F119
- **Source line:** P1 §5.3.1, §5.4.1, §7; P2 §3; P3 §7; P4 §6.3, §6.5; P5 §VIII. Human study: Perry et al. 2023, as reported in P1.
- **Visual:** the editor window from slide 1 returns. The open outline "Secure?" changes to "Checked by" with four small marks: review, scan, tests, approval.
- **Layout:** statement on top, two unequal columns, the returning editor motif at the right edge.
- **Builds:**
  0. Both column headings.
  1. The points under "What the evidence supports".
  2. The questions under "What remains open".
  3. The returning badge "Checked by".
- **Audience cue:** none
- **Minutes:** 1.5
- **Notes**
  - **Cues:** B0 the answer. B1 supported. B2 open. B3 back to the first scene.
  - **Say:**
    - [B0] Can we trust code that AI writes for us? My answer is: to the extent that we have checked it.
    - [B1] The evidence supports three points. Code can work and still be insecure. Asking for secure code showed no significant effect in the study that tested it. And AI can assist with review, but the papers do not support using it as the only check.
    - [B2] Three questions are still open. Is AI code worse than human code? The studies disagree. What causes the flaws? We have only proposed explanations. And nobody in these papers measured which combination of checks works best. The models also change quickly, and these results describe the versions that were tested.
    - [B3] At the beginning, one question was open. We answer it with a review, a scan, tests with hostile input, and a person who approves the result. For a small private script you may need less. For a system with personal data you need more.
  - **Key points:** conditional answer; three supported points; three open questions; the amount of checking depends on the risk.
  - **Context:** the level of checking by risk is our practical advice, not a result from the papers.
  - **Ask:** none.
  - **Transition:** "I promised to ask you one question again."
  - **Time:** 1.5 min. Clock 46:30 to 48:00.

### 21 — Would you deploy AI-generated code into a production application without reviewing it?
- **Message:** the audience compares its position now with its position at the start.
- **Purpose:** call to action, interaction 7
- **On-slide copy:**
  - Title (exact wording of slide 2): Would you deploy AI-generated code into a production application without reviewing it?
  - Options: Yes · No · It depends
  - Cue: Raise your hand for one option. 30 seconds.
  - After the vote: On your next AI-assisted change, which check will you add first?
- **Facts:** none
- **Source line:** none
- **Visual:** the same three tracks as slide 2 with before and after markers. `ix-poll data-poll="closing" data-compare="opening"`. If no opening tally was recorded, only the new tally shows.
- **Layout:** identical to slide 2, so that the comparison is visible.
- **Builds:**
  1. The poll options and tallies appear.
  2. The final question appears.
- **Audience cue:** `data-cue="vote"`, `ix-cue data-kind="vote" data-time="30 s"`
- **Minutes:** 1.5
- **Notes**
  - **Cues:** B0 read the same question. B1 vote and compare. B2 one personal step.
  - **Say:**
    - [B0] It is exactly the same question as at the beginning. Would you deploy AI-generated code into a production application without reviewing it?
    - [B1] Who says yes? Who says no? Who says it depends? Thank you.
    - Did anybody change their answer? What changed your mind?
    - [B2] One last thing to take with you. The next time an AI assistant writes code for you, which check will you add first? Thank you for your attention and for your ideas today.
  - **Key points:** same wording; compare without judging; each person chooses one check.
  - **Context:** a show of hands is not a scientific measurement, so do not present a change as proof of anything. If the vote did not change, say so and ask for reasons. The first vote appears beside this one after your first click on +. If people kept their answer, ask whether they have a new reason for it.
  - **Ask:** "What changed your mind?" Expected: the encryption example; the prompting result; "I would still say it depends, but now I know on what".
  - **Transition:** "All the sources are on the last slide."
  - **Time:** 1.5 min. Clock 48:00 to 49:30.

### 22 — References
- **Message:** every claim can be checked.
- **Purpose:** appendix
- **On-slide copy:** the reference list at the end of this file, in three groups: Primary papers · Studies cited through P1 · Background.
- **Facts:** all
- **Source line:** Accessed 25 December 2026
- **Visual:** typographic list. The five papers are large, the other two groups smaller. Links are active in the HTML version.
- **Layout:** one wide column for the five papers, two narrow columns below.
- **Builds:** none
- **Audience cue:** none
- **Minutes:** 0.5
- **Notes**
  - **Cues:** B0 show the sources and invite questions.
  - **Say:**
    - [B0] These are the five papers and the background sources. The studies that we cite through the review paper are ones we know through the review paper, so please read the originals before you cite them. The slides contain the links. I am happy to take your questions now.
  - **Key points:** five primary papers; secondary studies are marked; background sources only define concepts.
  - **Context:** questions are outside the 50 minutes. If you must include them, shorten slides 7, 9 and 15.
  - **Ask:** "Do you have any questions?"
  - **Transition:** none.
  - **Time:** 0.5 min. Clock 49:30 to 50:00.

---

# Timing
| # | Slide | Minutes | Cumulative |
|---|---|---|---|
| 01 | Opening question | 2.0 | 2.0 |
| 02 | Opening poll | 2.5 | 4.5 |
| 03 | Security terms | 3.0 | 7.5 |
| 04 | Function and security | 2.5 | 10.0 |
| 05 | Two implementations | 2.5 | 12.5 |
| 06 | How AI writes code | 2.5 | 15.0 |
| 07 | Rates and denominators | 2.5 | 17.5 |
| 08 | Vulnerability categories | 2.0 | 19.5 |
| 09 | Proposed explanations | 2.0 | 21.5 |
| 10 | SQL injection demonstration | 4.0 | 25.5 |
| 11 | Code challenge | 3.5 | 29.0 |
| 12 | Research map | 1.5 | 30.5 |
| 13 | Prompting result | 2.5 | 33.0 |
| 14 | Research discussion | 2.5 | 35.5 |
| 15 | AI review by scale | 1.5 | 37.0 |
| 16 | Critical question | 2.5 | 39.5 |
| 17 | Measures and limits | 2.0 | 41.5 |
| 18 | Workflow | 1.5 | 43.0 |
| 19 | Pull request scenario | 3.5 | 46.5 |
| 20 | Conclusion | 1.5 | 48.0 |
| 21 | Closing poll | 1.5 | 49.5 |
| 22 | References | 0.5 | 50.0 |

| Section | Slides | Planned | Brief |
|---|---|---|---|
| Introduction and poll | 1–2 | 4.5 | 5 |
| Fundamentals | 3–4 | 5.5 | 7 |
| Code challenges | 5, 11 | 6.0 | 5 |
| AI background | 6–7 | 5.0 | 6 |
| Risks | 8–10 | 8.0 | 9 |
| Research | 12–16 | 10.5 | 10 |
| Mitigation, including the scenario | 17–19 | 7.0 | 5 |
| Conclusion | 20–22 | 3.5 | 3 |
| **Total** | | **50.0** | **50** |

# Interactions
| # | Slide | Starts at | Type | Audience task | Response time | Can be shortened by |
|---|---|---|---|---|---|---|
| 1 | 02 | 2:00 | Opening poll | Raise a hand for one option | 45 s | Skipping the spoken reasons |
| 2 | 05 | 10:00 | Predict the outcome | Choose A or B and give a reason | 30 s | Taking the vote without reasons |
| 3 | 11 | 25:30 | Code challenge | Find the insecure line | 60 s | Giving a hint: "look at line 3" |
| 4 | 14 | 33:00 | Research discussion | Interpret the result first | 45 s | Taking one answer |
| 5 | 16 | 37:00 | Critical question | Discuss in pairs | 30 s | A show of hands instead |
| 6 | 19 | 43:00 | Pull request scenario | Find problems in pairs | 60 s | Collecting three findings |
| 7 | 21 | 48:00 | Closing poll | Raise a hand for one option | 30 s | Skipping the discussion of changes |

# Story in 60 seconds (action titles in order)
Can we trust code that AI writes for us? Would you deploy AI-generated code into a production application without reviewing it? Software security means protecting a system when someone tries to misuse it. Functional tests check expected use; security also depends on unexpected use. Both versions return the report. Which one is more secure, and why? A language model writes code by choosing one likely token after another. Studies find vulnerabilities in AI code, but their rates measure different things. Four categories made up most vulnerabilities detected in one Java study. Researchers propose explanations, but none of these papers tested the causes. SQL injection happens when user input becomes part of the command. Can you identify what is wrong with this implementation? Three papers study AI as the writer; two study AI as the reviewer. No tested prompting method significantly changed how often vulnerabilities appeared. An AI reviewer read 1,011 files. What does this result mean? Chat models did well on short samples, less well on advanced bugs. If AI-generated code passes functional tests, should we consider it secure? Each security measure helps with something and misses something. A recommended workflow puts four checks between AI generation and production. You are reviewing this pull request. What would you check before approving it? Trust AI-generated code to the extent that it has been checked. Would you deploy AI-generated code into a production application without reviewing it?

# Facts used per slide
| Slide | On the slide | In the notes only |
|---|---|---|
| 01, 02, 21 | none | none |
| 03 | F951, F954, F955, F957, F958 | F956 |
| 04 | F958 | none |
| 05 | F966 | none |
| 06 | none (P1 §2.1, P4 §3.1) | none |
| 07 | F103, F302, F303, F402 | F101, F102, F124, F906 |
| 08 | F304, F305, F306, F307, F308, F411 | F112, F122, F412, F413 |
| 09 | F111, F117, F315, F316, F416 | F123 |
| 10 | F959, F960, F961, F962, F963 | F112, F413 |
| 11 | F419, F967, F968, F969 | F965 |
| 12 | F101, F210, F301, F401, F501 | none |
| 13 | F403, F417, F903, F904 | F111, F116, F401, F404, F414 |
| 14 | F203, F210, F212 | F201, F202, F209, F213 |
| 15 | F502, F503, F504, F505 | F501, F506 |
| 16 | F107, F108, F126 | F109, F110, F125, F310, F901 |
| 17 | F118, F119, F123, F319, F403, F418, F958, F970, F971, F972, F973, F974 | F120, F317, F415, F975 |
| 18 | F119, F120, F317, F415, F958, F970, F972, F974, F975 | F113 |
| 19 | F958, F959, F960, F964, F972, F973 | F120, F975 |
| 20 | F108, F117, F119, F125, F202, F403, F414, F415, F506 | none |

Parked and not used: F214, F312, F318.

# References (slide 22)
**Primary papers**
- [P1] Negri-Ribalta, C., Geraud-Stewart, R., Sergeeva, A., & Lenzini, G. (2024). A systematic literature review on the impact of AI models on the security of code generation. *Frontiers in Big Data, 7*, 1386720. https://doi.org/10.3389/fdata.2024.1386720
- [P2] Amro, A., & Alalfi, M. H. (2026). GitHub's Copilot Code Review: Can AI spot security flaws before you commit? In *Proceedings of the 39th Canadian Conference on Artificial Intelligence*, Proceedings of Machine Learning Research, 318, 825–832. https://proceedings.mlr.press/v318/amro26a.html
- [P3] Sabra, A., Schmitt, O., & Tyler, J. (2025). *Assessing the quality and security of AI-generated code: A quantitative analysis* (arXiv:2508.14727v1) [Preprint]. arXiv. https://doi.org/10.48550/arXiv.2508.14727 (authors work for Sonar)
- [P4] Kharma, M. F., Sabbah, A., Alkhanafseh, M., Hammoudeh, M., & Mohaisen, D. (2026). *An empirical evaluation of LLM-generated code security across prompting methods* (arXiv:2605.24298v1) [Preprint]. arXiv. https://doi.org/10.48550/arXiv.2605.24298
- [P5] Mhatre, A., Nader, N., Diehl, P., & Gupta, D. (2026). Can LLMs find bugs in code? An evaluation from beginner errors to security vulnerabilities in Python and C++. In *SoutheastCon 2026* (pp. 1–8). IEEE. https://doi.org/10.1109/SoutheastCon63549.2026.11476483 (read as arXiv:2508.16419v2)

**Studies cited as reported in P1 (originals not read)**
- Asare, O., Nagappan, M., & Asokan, N. (2023). Is GitHub's Copilot as bad as humans at introducing vulnerabilities in code? *Empirical Software Engineering, 28*, 129.
- He, J., & Vechev, M. (2023). Large language models for code: Security hardening and adversarial testing. *ACM CCS*, 1865–1879.
- Pearce, H., Ahmad, B., Tan, B., Dolan-Gavitt, B., & Karri, R. (2022). Asleep at the keyboard? Assessing the security of GitHub Copilot's code contributions. *IEEE S&P*, 754–768.
- Pearce, H., Tan, B., Ahmad, B., Karri, R., & Dolan-Gavitt, B. (2023). Examining zero-shot vulnerability repair with large language models. *IEEE S&P*, 2339–2356.
- Perry, N., Srivastava, M., Kumar, D., & Boneh, D. (2023). Do users write more insecure code with AI assistants? *ACM CCS*, 2785–2799.
- Sandoval, G., Pearce, H., Nys, T., Karri, R., Garg, S., & Dolan-Gavitt, B. (2023). Lost at C: A user study on the security implications of large language model code assistants. *USENIX Security 23*, 2205–2222.

On the slide, He & Vechev, Pearce et al. 2023, Asare et al. and Sandoval et al. may be printed small: they appear only in the notes.

**Background (definitions and secure coding practice only)**
- [B1] NIST. Vulnerability. *CSRC Glossary*. https://csrc.nist.gov/glossary/term/vulnerability
- [B2] NIST. Threat. *CSRC Glossary*. https://csrc.nist.gov/glossary/term/threat
- [B3] NIST. Attack. *CSRC Glossary*. https://csrc.nist.gov/glossary/term/attack
- [B4] NIST. Software assurance. *CSRC Glossary*. https://csrc.nist.gov/glossary/term/software_assurance
- [B5] Souppaya, M., Scarfone, K., & Dodson, D. (2022). *Secure Software Development Framework (SSDF) version 1.1* (NIST SP 800-218). https://doi.org/10.6028/NIST.SP.800-218
- [B6] MITRE. CWE-89: SQL Injection. https://cwe.mitre.org/data/definitions/89.html
- [B7] MITRE. CWE-798: Use of Hard-coded Credentials. https://cwe.mitre.org/data/definitions/798.html
- [B8] MITRE. CWE-327: Use of a Broken or Risky Cryptographic Algorithm. https://cwe.mitre.org/data/definitions/327.html
- [B9] MITRE. CWE-22: Path Traversal. https://cwe.mitre.org/data/definitions/22.html
- [B11] OWASP Foundation. SQL Injection. https://owasp.org/www-community/attacks/SQL_Injection
- [B12] OWASP Cheat Sheet Series. SQL Injection Prevention. https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
- [B13] OWASP Foundation. Source Code Analysis Tools. https://owasp.org/www-community/Source_Code_Analysis_Tools
- [B14] OWASP Foundation (S. Springett). Component Analysis. https://owasp.org/www-community/Component_Analysis
- [B15] OWASP Foundation (V. Drake). Threat Modeling. https://owasp.org/www-community/Threat_Modeling
- [B16] OWASP Cheat Sheet Series. Cryptographic Storage. https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html
- [B17] Oracle. Java Cryptography Architecture (JCA) Reference Guide, Java SE 17. https://docs.oracle.com/en/java/javase/17/security/java-cryptography-architecture-jca-reference-guide.html
- [B18] OWASP. Security fundamentals. *OWASP Developer Guide*. https://devguide.owasp.org/en/02-foundations/01-security-fundamentals/

[B10] (CWE Glossary) was collected but is not cited on a slide.
