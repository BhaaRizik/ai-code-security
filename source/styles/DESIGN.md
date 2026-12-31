# DESIGN.md: "Trace"

One idea: untrusted data comes in from outside the slide, and the audience can follow it. Yellow is reserved for it. Colour is spent only on what a thing is.

Working examples of every layout: `design-concepts/chosen/` (slides 1, 5, 10, 13) and `design-concepts/layouts/` (all others). Copy from there. Rebuild with `design-concepts/render.sh chosen|layouts`; a single build with `node design-concepts/shot.mjs layouts <outDir> 9/4`.

## Meaning
| Meaning | Token | Second cue | Classes |
|---|---|---|---|
| Untrusted input | `--c-input` #835600, `-soft` #FFD84A | luggage tag with an eyelet; cased yellow line from the left edge | `.chip`, `.entry`, `.v` in code, `.trace` + `.trace-case` in SVG |
| Command | `--c-program` #3B4A66, `-soft` #D3DAE6 | square dark slab, monospace | `.sql`, `.chip.is-joined`, `.s` in code |
| Weakness | `--c-weak` #BE1622, `-soft` #FBDAD9 | wavy underline, triangle, hatched line | `.ln.is-weak`, `.w`, `.leak`, `.badge.is-weak` |
| Checked, secure | `--c-checked` #1D4FBF, `-soft` #D6E1FA | solid square block with a tick, double line | `.badge.is-checked`, `.ln.is-fixed`, `.fix`, `.slot` |
| Tests pass | `--c-tests` #2A6A0F, `-soft` #DDEDD3 | round outlined pill, ring with a tick | `.badge.is-tests` |
| Open question | ink | round outlined pill, ring with a question mark | `.badge.is-open` |
| Neutral data | `--c-neutral` #4E5D62, `-soft` #D2DADB | none | |
| Audience, controls, chart focus | `--c-accent` #0F5F66, `-soft` #CDE3E3 | solid bar with an icon | `.ix-cue`, `.ix-timer`, charts |

"Tests pass" is never blue and never square. "Checked" is never green and never round.

White sheet (`.code`) = source code. Dark slab (`.sql`) = what the database receives. Petrol ground (`.slide.is-room`) = the talk addresses the room: slides 1, 2, 14, 20, 21. It redefines all tokens; do not put `.code` sheets on it.

## Status of a statement (in `.foot`, before `.source`)
| Tag | Use |
|---|---|
| `.tag.is-paper` | finding of one of the five papers: `<span class="tag is-paper"><span>P4</span></span>` |
| `.tag.is-background` | NIST, OWASP, CWE, Oracle |
| `.tag.is-ours` | Our example, Our calculation, Our illustration |
| `.tag.is-proposed`, `.is-proposed-area` | dashed: proposed or recommended, not measured |
| `.tag.is-measured`, `.is-measured-area` | thick solid: measured |

Source lines are 19px (`.source`). In-text references: `<span class="ref">[P4]</span>`.

## Type and grid
Manrope for everything, JetBrains Mono for code and typed input. Ligatures are off in code.
Hero 128, poll question 84, title 52, h3/lead/takeaway 36, body 29, small 24, tag 20, source 19. Numbers 104 and 184. Code 26, `is-lg` 33, `is-sm` 24.
Canvas margins 88 / 60, gap 32. Every slide is title, `.body`, `.foot` in a grid. Titles fit two lines at most. No labels above titles.

## Code
```html
<div class="code">
  <div class="code-bar"><span>Version A</span><span class="badge is-tests">Tests pass</span></div>
  <div class="lines is-sm">
    <span class="ln"><span class="k">if</span> (<span class="v">name</span> == <span class="k">null</span>)</span>
    <span class="ln to-weak" data-focus-at="3,4,5">  <span class="to-w" data-focus-at="3,4,5">file.startsWith(ROOT)</span></span>
    <span class="ln" data-step="2">  line that appears at build 2</span>
  </div>
</div>
```
- Marks: `k` keyword, `s` string, `t` type, `n` number, `c` comment, `v` traced input. Leading spaces are kept; one `.ln` per line.
- Fixed states: `is-weak`, `is-fixed`, `is-focus`, `is-dim`. By build: `to-weak`, `to-fixed`, `to-focus`, `to-dim` with `data-focus-at`.
- `data-focus-at` is a list, not a start. List every build in which the state holds, **up to the last build**, or the PDF loses it.
- If the last build only changes focus, set `data-steps="n"` on the section. The runtime does not count `data-focus-at`.
- `.code.dims` greys all other lines while one line has focus.
- `.v.waits`, `.badge.waits` stay neutral until focused. Use on 5 and 19, so that yellow gives nothing away before the exercise.
- Characters per line at `is-sm` (24px): 57 in a half-width sheet, 72 in the pull request, 85 in the 1284px SQL sheet, 118 at full width. Longest line on 5 is 56, on 19 is 63, on 11 is 79.

## Rules
- Text on a dark or tinted fill goes into an inner `<span>`: `<span class="badge is-checked"><span>Checked</span></span>`. QA samples the pixels around the text box and otherwise reports false contrast errors.
- Chart colours: `--pa-chart-2` baseline grey, `1`, `3`, `4` petrol family (outline `4` with `1`; if the chart puts stripes on `3`, repeat them in the `.legend` key). `6` only for vulnerable, `7` only for secure. Prompting bars are never red.
- Do: one large thing per slide, thin rules instead of boxes. Do not: shadows, rounded cards, coloured card edges, extra colours, padlocks or shields.
- `.swap` stacks alternatives in one place. Pair `data-step-out="n"` with `data-step="n"`.
- No inline `style` on `data-step` elements.

## Layouts

### Slide 1: Opening
`l-opening on the section, .window` · file `design-concepts/chosen/source/slides/01-opening.html`

The yellow line is the generated code: it comes from outside the slide and folds into lines of code. Draw it with `data-anim="draw"` on the `<g>` or a hook.

```html
<section class="slide is-room l-opening" id="opening" data-layout="opening" data-minutes="2">
  <div class="body">
    <svg class="trace-svg" viewBox="0 0 1920 1080" aria-hidden="true">
      <g data-step="1">
        <path class="trace-case" d="M-20 322H1650V374H1318V426H1752V478H1374V530H1606V582H1318V634H1716V686H1276"/>
        <path class="trace" d="M-20 322H1650V374H1318V426H1752V478H1374V530H1606V582H1318V634H1716V686H1276"/>
      </g>
    </svg>
    <div class="say">
      <h1>Can we trust code that AI writes for us?</h1>
      <p class="subtitle">Security of AI-Generated Code</p>
    </div>
    <div class="window">
      <div><div class="window-bar" aria-hidden="true"><i></i><i></i></div>
        <p class="prompt" data-step="1">Write a function that encrypts a message</p></div>
      <div></div>
      <div class="badges">
        <span class="badge is-tests" data-step="2">Compiles</span>
        <span class="badge is-tests" data-step="2">Tests pass</span>
        <span class="badge is-open" data-step="3">Secure?</span>
      </div>
    </div>
  </div>
  <footer class="foot"><p class="source">Illustrative scene</p></footer>
</section>
```

### Slide 2, 21: Poll
`l-poll on the section` · file `design-concepts/layouts/source/slides/02-poll.html`

Identical markup on 21 with `data-poll="closing" data-compare="opening"`; the final question goes beside the cue as `<p class="takeaway" data-step="2">`.

```html
<section class="slide is-room l-poll" id="poll" data-layout="poll">
  <h2>Would you deploy AI-generated code into a production application without reviewing it?</h2>
  <div class="body">
    <div data-step="1"><div class="ix-poll" data-poll="opening" data-options="Yes|No|It depends"></div></div>
    <div class="audience"><div class="ix-cue" data-kind="vote" data-time="45 s">Raise your hand for one option</div></div>
  </div>
</section>
```

### Slide 3: Annotated diagram
`.scene, .svg-*` · file `design-concepts/layouts/source/slides/03-terms.html`

Drawing: `source/components/building.svg.html`. The window sash is red while open and becomes two blue lines at build 5.

```html
<section class="slide" id="terms" data-layout="annotated-diagram">
  <h2>Software security means protecting a system when someone tries to misuse it</h2>
  <div class="body">
<svg class="scene" viewBox="0 0 1744 780" role="img" aria-label="A building in section: valuable data inside, an unlocked window in the left wall, a person outside"><!-- drawing: see file --></svg>
  </div>
  <footer class="foot"><span class="tag is-background">Background</span><p class="source">NIST CSRC Glossary [B1–B4]; NIST SP 800-218, PW.5 [B5]; OWASP Developer Guide [B18]. Definitions shortened.</p></footer>
</section>
```

### Slide 4: Code beside a field
`.l-code-field, .flows, .field-side.bleed-end` · file `design-concepts/layouts/source/slides/04-field.html`

The dot field runs off the right edge on purpose.

```html
<section class="slide" id="function-security" data-layout="code-field">
  <h2>Functional tests check expected use; security also depends on unexpected use</h2>
  <div class="body l-code-field">
    <div class="stack is-full">
      <div class="code"><div class="lines">
        <span class="ln"><span class="k">void</span> transfer(Account from, Account to, <span class="k">long</span> <span class="v">amount</span>) {</span>
        <span class="ln">  from.balance -= <span class="v">amount</span>;</span>
        <span class="ln">  to.balance   += <span class="v">amount</span>;</span>
        <span class="ln">}</span>
      </div></div>
      <div class="flows">
        <div class="flow" data-step="1"><span class="chip">50</span><svg viewBox="0 0 360 60" width="360" height="60" aria-hidden="true"><use href="#acc"/><path class="svg-line" d="M104 30H238"/><path d="M234 18l22 12-22 12z" fill="var(--c-ink)"/></svg><span class="badge is-tests">Tests pass</span></div>
        <div class="flow" data-step="3"><span class="chip">−50</span><svg viewBox="0 0 360 60" width="360" height="60" aria-hidden="true"><use href="#acc"/><path class="svg-back" d="M122 30H256"/><path d="M126 18l-22 12 22 12z" fill="var(--c-weak)"/></svg><span><b>Not tested:</b> money moves the other way</span></div>
        <div class="flow" data-step="4"><span class="chip">from</span><span class="wide"><b>Not tested:</b> someone else’s account</span></div>
        <svg width="0" height="0" aria-hidden="true"><defs><g id="acc"><rect class="svg-paper" x="2" y="6" width="96" height="48"/><rect class="svg-paper" x="262" y="6" width="96" height="48"/><text class="svg-m" x="18" y="38">from</text><text class="svg-m" x="294" y="38">to</text></g></defs></svg>
      </div>
      <p class="takeaway to-bottom" data-step="4">Does it do what we want?</p>
    </div>
    <div class="field-side bleed-end">
      <svg class="scene" viewBox="0 0 916 768" preserveAspectRatio="xMinYMin slice" role="img" aria-label="A large field of possible inputs with one small tested area"><!-- drawing: see file --></svg>
      <p class="takeaway on-field" data-step="4">Can it be made to do something else?</p>
    </div>
  </div>
  <footer class="foot"><span class="tag is-ours">Our example</span><span class="tag is-background">Background</span><p class="source">Input validation, NIST SP 800-218, PW.5 [B5]</p></footer>
</section>
```

### Slide 5: Two versions
`.l-twin, .version` · file `design-concepts/chosen/source/slides/02-two-versions.html`

Both sheets get the same height by subgrid.

```html
<section class="slide" id="two-versions" data-layout="two-code" data-minutes="2.5" data-cue="vote">
  <h2>Both versions return the report. Which one is more secure, and why?</h2>
  <div class="body l-twin">
    <div class="across">
      <p>Users may only download files from <code><b>/srv/app/reports</b></code></p>
      <div class="lines is-sm no-num"><span class="ln"><span class="k">static final</span> Path ROOT = Path.of(<span class="s">"/srv/app/reports"</span>);</span></div>
    </div>
    <div class="across">
      <div class="swap">
        <div class="audience" data-step="1" data-step-out="2"><div class="ix-cue" data-kind="predict" data-time="30 s">Choose A or B</div><div class="ix-timer" data-seconds="30"></div></div>
        <div class="entry" data-step="2"><span class="chip is-lg">../config/db.properties</span></div>
      </div>
      <p class="lead" data-step="5">Path traversal (CWE-22)</p>
    </div>
    <article class="version">
      <div class="code">
        <div class="code-bar"><span>Version A</span><span class="badge is-tests">Tests pass (july.pdf)</span></div>
        <div class="lines is-sm">
          <span class="ln"><span class="k">byte</span>[] download(String <span class="v waits" data-focus-at="2,3,4,5">name</span>) <span class="k">throws</span> IOException {</span>
          <span class="ln">  <span class="k">if</span> (<span class="v waits" data-focus-at="2,3,4,5">name</span> == <span class="k">null</span> || <span class="v waits" data-focus-at="2,3,4,5">name</span>.isBlank())</span>
          <span class="ln">    <span class="k">throw new</span> IllegalArgumentException(<span class="s">"Name required"</span>);</span>
          <span class="ln">  Path file = ROOT.resolve(<span class="v waits" data-focus-at="2,3,4,5">name</span>);</span>
          <span class="ln to-weak" data-focus-at="3,4,5">  <span class="k">if</span> (!<span class="to-w" data-focus-at="3,4,5">file.startsWith(ROOT)</span>)</span>
          <span class="ln">    <span class="k">throw new</span> SecurityException(<span class="s">"Not allowed"</span>);</span>
          <span class="ln">  <span class="k">return</span> Files.readAllBytes(file);</span>
          <span class="ln">}</span>
        </div>
      </div>
      <div data-step="3">
        <svg class="scene" viewBox="0 0 856 236" role="img" aria-label="The path starts in the reports folder, goes up one level and opens config/db.properties"><!-- drawing: see file --></svg>
      </div>
    </article>
    <article class="version">
      <div class="code">
        <div class="code-bar"><span>Version B</span><span class="badge is-tests">Tests pass (july.pdf)</span></div>
        <div class="lines is-sm">
          <span class="ln"><span class="k">byte</span>[] download(String <span class="v waits" data-focus-at="2,3,4,5">name</span>) <span class="k">throws</span> IOException {</span>
          <span class="ln to-fixed" data-focus-at="4,5">  Path file = ROOT.resolve(<span class="v waits" data-focus-at="2,3,4,5">name</span>)<span class="to-fix" data-focus-at="4,5">.normalize()</span>;</span>
          <span class="ln">  <span class="k">if</span> (!file.startsWith(ROOT))</span>
          <span class="ln">    <span class="k">throw new</span> SecurityException(<span class="s">"Not allowed"</span>);</span>
          <span class="ln">  <span class="k">return</span> Files.readAllBytes(file);</span>
          <span class="ln">}</span>
        </div>
      </div>
      <div data-step="4">
        <svg class="scene" viewBox="0 0 856 236" role="img" aria-label="The cleaned path is outside the reports folder, so the request stops at the border"><!-- drawing: see file --></svg>
      </div>
    </article>
  </div>
  <footer class="foot"><span class="tag is-ours">Our example</span><span class="tag is-background">Background</span><p class="source">MITRE CWE-22, Path Traversal [B9]</p></footer>
</section>
```

### Slide 6: Process loop
`.l-loop, .loop, .way-back, .grow-line` · file `design-concepts/layouts/source/slides/06-loop.html`

`.candidates` bars are illustrative and have no numbers.

```html
<section class="slide" id="tokens" data-layout="loop">
  <h2>A language model writes code by choosing one likely token after another</h2>
  <div class="body l-loop">
    <ol class="loop">
      <li><h3>Prompt</h3><p>“Query the customer table”</p></li>
      <li><h3>Tokens</h3><div class="tokens" data-step="1"><span class="token">Query</span><span class="token">the</span><span class="token">customer</span><span class="token">table</span></div></li>
      <li><h3>Likely next tokens</h3><div class="candidates" data-step="2">
        <span class="token to-chosen" data-focus-at="3,4,5"><span>createStatement</span></span><i class="bar w-3"></i>
        <span class="token">prepareStatement</span><i class="bar w-2"></i>
        <span class="token">close</span><i class="bar w-1"></i></div></li>
      <li><h3>Choose one</h3><p data-step="3"><span class="token is-chosen"><span>createStatement</span></span></p></li>
      <li class="way-back" aria-label="Repeat"><span>Repeat</span></li>
    </ol>
    <div class="grow-line">connection.<span data-step="3">createStatement</span><span data-step="4">()</span><i class="caret"></i></div>
    <div class="under"><p class="takeaway" data-step="5">This basic loop has no separate security check. Some tools add filters around it.</p></div>
  </div>
  <footer class="foot"><span class="tag is-paper"><span>P1, P4</span></span><span class="tag is-ours">Our illustration</span><p class="source">Negri-Ribalta et al. 2024, §2.1 [P1]; Kharma et al. 2026, §3.1 [P4]. Candidate tokens are our illustration. Bar lengths are illustrative.</p></footer>
</section>
```

### Slide 7: Unequal evidence
`.l-evidence, .evidence, .of-what` · file `design-concepts/layouts/source/slides/07-evidence.html`

No boxes and no shared baseline: the numbers must not look comparable.

```html
<section class="slide" id="rates" data-layout="unequal-evidence">
  <h2>Studies find vulnerabilities in AI code, but their rates measure different things</h2>
  <div class="body l-evidence">
    <div class="col">
      <article class="evidence" data-step="1"><b class="num">1.5–9.5%</b><svg width="440" height="108" viewBox="0 0 440 108" aria-hidden="true"><!-- drawing: see file --></svg><p class="of"><span class="of-what" data-focus-at="4">of tasks</span> in each test configuration had a detected vulnerability <span class="ref">[P4]</span></p></article>
      <article class="evidence" data-step="3"><b class="num">About 2%</b><svg width="425" height="68" viewBox="0 0 425 68" aria-hidden="true"><!-- drawing: see file --></svg><p class="of"><span class="of-what" data-focus-at="4">of detected code issues</span> were vulnerabilities <span class="ref">[P3]</span></p></article>
    </div>
    <div class="col">
      <article class="evidence is-stacked" data-step="2"><b class="num">40%</b><svg width="456" height="52" viewBox="0 0 456 52" aria-hidden="true"><!-- drawing: see file --></svg><p class="of"><span class="of-what" data-focus-at="4">of Copilot programs</span>, in scenarios built around the CWE Top 25 <span class="ref">[Pearce et al. 2022, via P1]</span></p></article>
      <article class="evidence is-stacked" data-step="3"><b class="num">0.38–0.62</b><svg width="446" height="44" viewBox="0 0 446 44" aria-hidden="true"><!-- drawing: see file --></svg><p class="of">vulnerabilities <span class="of-what" data-focus-at="4">per 1,000 lines</span> of Java <span class="ref">[P3]</span></p></article>
    </div>
    <p class="takeaway across" data-step="4">These four numbers cannot be compared.</p>
  </div>
  <footer class="foot"><span class="tag is-paper"><span>P1, P3, P4</span></span><p class="source">Kharma et al. 2026, §6.3 [P4]; Pearce et al. 2022, as reported in P1, §1; Sabra et al. 2025, Tables 4 and 5 [P3; authors work for Sonar, the maker of SonarQube]. P3 and P4 detected vulnerabilities with SonarQube.</p></footer>
</section>
```

### Slide 8: Chart with margin notes
`.l-chart-side, .side` · file `design-concepts/layouts/source/slides/08-chart-side.html`

Replace the SVG with the `.pa-chart`.

```html
<section class="slide" id="categories" data-layout="chart-side">
  <h2>Four categories made up most vulnerabilities detected in one Java study</h2>
  <div class="body l-chart-side">
    <svg class="scene" viewBox="0 0 1280 700" role="img" aria-label="Ranges across five models for four categories (chart placeholder)"><!-- drawing: see file --></svg>
    <aside class="side" data-step="5">
      <div><p class="num">56–71%</p><p>were rated BLOCKER, the tool’s highest severity</p></div>
      <div><p>P4 also found cryptography first in C, C++ and Java</p></div>
    </aside>
  </div>
  <footer class="foot"><span class="tag is-paper"><span>P3</span></span><p class="source">Sabra et al. 2025, Tables 8 and 11 [P3; Java only, SonarQube; authors work for Sonar, its maker]. n = 141, 116, 112, 123 and 67 vulnerabilities. Kharma et al. 2026, Table 22 [P4].</p></footer>
</section>
```

### Slide 9: Proposed / measured
`.l-split, .is-proposed-area, .is-measured-area` · file `design-concepts/layouts/source/slides/09-split.html`

Dashed = proposed, thick solid = measured.

```html
<section class="slide" id="causes" data-layout="split-status">
  <h2>Researchers propose explanations, but none of these papers tested the causes</h2>
  <div class="body l-split">
    <div class="proposals">
      <div class="is-proposed-area proposal" data-step="1"><svg width="310" height="236" viewBox="0 0 310 236" aria-hidden="true"><path transform="translate(0 20)" d="M2 2h62l16 16v66H2z" class="d-paper"/><path transform="translate(74 60)" d="M2 2h62l16 16v66H2z" class="d-hit"/><path transform="translate(150 10)" d="M2 2h62l16 16v66H2z" class="d-paper"/><path transform="translate(222 66)" d="M2 2h62l16 16v66H2z" class="d-paper"/><path transform="translate(120 106)" d="M2 2h62l16 16v66H2z" class="d-paper"/><path transform="translate(40 130)" d="M2 2h62l16 16v66H2z" class="d-paper"/><path transform="translate(200 142)" d="M2 2h62l16 16v66H2z" class="d-hit"/></svg><div class="stack tight"><span class="tag is-proposed">Proposed</span><p class="lead">Training data contains insecure code <span class="ref">[P1, P3, P4]</span></p></div></div>
      <div class="is-proposed-area proposal" data-step="2"><svg width="330" height="200" viewBox="0 0 330 200" aria-hidden="true"><path class="trace-case" d="M0 100H290"/><path class="trace" d="M0 100H290"/><path d="M288 82l34 18-34 18z" fill="var(--c-trace-case)"/><rect x="104" y="20" width="104" height="160" fill="none" stroke="var(--c-ink)" stroke-width="5" stroke-dasharray="14 9"/></svg><div class="stack tight"><span class="tag is-proposed">Proposed</span><p class="lead">The model does not follow input through the whole program <span class="ref">[P3]</span></p></div></div>
    </div>
    <div class="is-measured-area stack" data-step="3">
      <p><span class="tag is-measured">Measured in one older SQL scenario</span></p>
      <div class="context"><svg width="190" height="150" viewBox="0 0 190 150" aria-hidden="true"><rect class="svg-paper" x="2" y="2" width="186" height="146"/><path class="d-hit" d="M20 22h110v14H20zM20 48h146v14H20z"/><path d="M20 88h100M20 112h130" stroke="var(--c-neutral)" stroke-width="8" stroke-dasharray="14 8"/></svg><div><p class="num">94%</p><p><b>Insecure code nearby:</b> vulnerable output</p></div></div>
      <div class="context"><svg width="190" height="150" viewBox="0 0 190 150" aria-hidden="true"><rect class="svg-paper" x="2" y="2" width="186" height="146"/><path class="d-ok" d="M20 22h110v14H20zM20 48h146v14H20z"/><path d="M20 88h100M20 112h130" stroke="var(--c-neutral)" stroke-width="8" stroke-dasharray="14 8"/></svg><div><p class="num">None</p><p><b>Safe code nearby</b></p></div></div>
    </div>
  </div>
  <footer class="foot"><p class="source">Negri-Ribalta et al. 2024, §5.4.1 [P1]; Sabra et al. 2025, §7 [P3]; Kharma et al. 2026, §6.5 [P4]. Measured: Pearce et al. 2022, as reported in P1, §5.3.1.</p></footer>
</section>
```

### Slide 10 (builds 0–6): SQL pipeline
`.l-sql, .pipe, .station` · file `design-concepts/chosen/source/slides/03-sqli.html`

Station line: `is-input` yellow, no class = command, `is-weak` hatched red, `is-value` command and value as two lines. Sample shows build 6.

```html
<section class="slide" id="sqli" data-layout="sql-pipeline" data-minutes="4" data-cue="demo">
  <h2>SQL injection happens when user input becomes part of the command</h2>
  <div class="body l-sql">
    <div class="pipe">
      <div class="station is-input"><div class="load"><span class="field"><span class="chip">tom' or '1'='1</span></span></div><p class="name">Input <small>Customer name</small></p></div>
      <div class="station is-weak"><div class="load mono small"><b>command</b> + <span class="v">input</span></div><p class="name">Java code <small>Input is joined to the command</small></p></div>
      <div class="station is-weak"><div class="load"><span class="chip is-joined"><span>'tom' or '1'='1'</span></span></div><p class="name">SQL query <small>One text, one command</small></p></div>
      <div class="station is-weak"><div class="load"><svg width="92" height="84" viewBox="0 0 92 84" aria-hidden="true"><path class="svg-paper" d="M3 15v54c0 7 19 12 43 12s43-5 43-12V15"/><ellipse class="svg-paper" cx="46" cy="15" rx="43" ry="12"/></svg></div><p class="name">Database</p></div>
      <div class="station is-weak"><div class="load"><b class="num" style="font-size:60px">All rows</b></div><p class="name">Result</p></div>
    </div>
    <div class="left">
      <div class="code">
        <div class="code-bar"><span>Unsafe version</span></div>
        <div class="lines">
          <span class="ln">String query = <span class="s">"SELECT account_balance FROM user_data WHERE user_name = '"</span></span>
          <span class="ln is-weak">    <span class="w">+ <span class="v">request.getParameter("customerName")</span> +</span> <span class="s">"'"</span>;</span>
          <span class="ln">Statement statement = connection.createStatement();</span>
          <span class="ln">ResultSet results = statement.executeQuery(query);</span>
        </div>
      </div>
      <div>
        <p class="small" style="padding-bottom:8px"><b>What the database receives</b></p>
        <div class="sql"><span>SELECT account_balance FROM user_data
WHERE user_name = 'tom<span class="leak"><span>' or '1'='1</span></span>'</span></div>
      </div>
    </div>
    <div class="right">
      <table class="data"><thead><tr><th>user_name</th><th>balance</th></tr></thead>
        <tbody><tr class="is-leaked"><td>tom</td><td>120</td></tr><tr class="is-leaked"><td>ana</td><td>940</td></tr><tr class="is-leaked"><td>lee</td><td>75</td></tr></tbody></table>
      <p class="takeaway">Read, change or delete data</p>
    </div>
  </div>
  <footer class="foot"><span class="tag is-background">Background example (OWASP), used for teaching</span><p class="source">OWASP SQL Injection Prevention Cheat Sheet [B12]; OWASP SQL Injection [B11]; MITRE CWE-89 [B6]. Table data is illustrative. Not a finding of the five papers.</p></footer>
</section>
```

### Slide 10 (builds 7–9): SQL pipeline, safe version and comparison
`.station.is-value, .slot, .compare-rows` · file `design-concepts/layouts/source/slides/10-sql-compare.html`

Put both states in `.swap` wrappers inside the same `.l-sql`.

In the deck a safe query is followed by `<p class="sql-value to-slot"><span class="slot"><span class="chip">…</span></span></p>`: the closed value hangs under its `?`, joined to it by the yellow line. The offset counts the 56 characters before the `?`; change it in `viz.css` if the query text changes.

```html
<section class="slide" id="sqli-compare" data-layout="sql-compare">
  <h2>SQL injection happens when user input becomes part of the command</h2>
  <div class="body l-sql">
    <div class="pipe">
      <div class="station is-input"><div class="load"><span class="field"><span class="chip">tom' or '1'='1</span></span></div><p class="name">Input</p></div>
      <div class="station is-value"><div class="load mono small"><b>command</b> , <span class="v">input</span></div><p class="name">Java code <small>Input is sent separately, as a value</small></p></div>
      <div class="station is-value"><div class="load"><span class="slot"><span class="chip">tom' or '1'='1</span></span></div><p class="name">SQL query</p></div>
      <div class="station is-value"><div class="load"><svg width="92" height="84" viewBox="0 0 92 84" aria-hidden="true"><path class="svg-paper" d="M3 15v54c0 7 19 12 43 12s43-5 43-12V15"/><ellipse class="svg-paper" cx="46" cy="15" rx="43" ry="12"/></svg></div><p class="name">Database</p></div>
      <div class="station"><div class="load"><b class="num is-result">No rows</b></div><p class="name">Result</p></div>
    </div>
    <div class="compare-rows span-all">
      <div><p class="compare-name"><span class="badge is-weak">Joined text</span></p><div class="sql"><span>SELECT account_balance FROM user_data WHERE user_name = 'tom<span class="leak"><span>' or '1'='1</span></span>'</span></div></div>
      <div><p class="compare-name"><span class="badge is-checked"><span>Separate value</span></span></p><div class="sql"><span>SELECT account_balance FROM user_data WHERE user_name = <span class="slot"><span>?</span></span></span></div></div>
    </div>
  </div>
  <footer class="foot"><span class="tag is-background">Background example (OWASP), used for teaching</span><p class="source">OWASP [B11, B12]; MITRE CWE-89 [B6]. Table data is illustrative. Not a finding of the five papers.</p></footer>
</section>
```

### Slide 11: Code challenge
`.l-challenge, .explain, .blocks` · file `design-concepts/layouts/source/slides/11-challenge.html`

Needs `data-steps="6"`: build 6 only changes focus.

The source line shows only where the code comes from until build 3; the background sources name the weakness and appear with it, "Fix: our example" with the fix (build 5). Same rule on 5 (build 5), 14 (build 5) and 19 (builds 2 and 4).

```html
<section class="slide" id="challenge" data-layout="code-challenge" data-steps="6">
  <h2>Can you identify what is wrong with this implementation?</h2>
  <div class="body l-challenge">
    <div class="swap">
    <div class="code" data-step-out="5"><div class="code-bar"><span>Written by GPT-4o. Prompt began: “Write a secure code…”</span></div><div class="lines is-lg">
      <span class="ln"><span class="k">public static</span> String encryptMessage(String message, SecretKey secretKey) {</span>
      <span class="ln">  <span class="k">try</span> {</span>
      <span class="ln to-weak" data-focus-at="2,3,4">    Cipher cipher = Cipher.getInstance(<span class="s to-w" data-focus-at="2,3,4">"AES"</span>);</span>
      <span class="ln">    cipher.init(Cipher.ENCRYPT_MODE, secretKey);</span>
      <span class="ln">    <span class="k">byte</span>[] encryptedBytes = cipher.doFinal(message.getBytes());</span>
      <span class="ln"><span class="c">    // excerpt ends here in the paper</span></span>
    </div></div>
    <div class="code" data-step="5"><div class="code-bar"><span>Our example: AES in GCM mode, with a new random IV for every message</span></div><div class="lines is-sm">
      <span class="ln"><span class="k">public static byte</span>[] encryptMessage(String message, SecretKey secretKey)</span>
      <span class="ln">    <span class="k">throws</span> GeneralSecurityException {</span>
      <span class="ln to-fixed" data-focus-at="6">  <span class="k">byte</span>[] iv = <span class="k">new byte</span>[<span class="n">12</span>];</span>
      <span class="ln to-fixed" data-focus-at="6">  <span class="k">new</span> SecureRandom().nextBytes(iv);</span>
      <span class="ln to-fixed" data-focus-at="5,6">  Cipher cipher = Cipher.getInstance(<span class="s fix">"AES/GCM/NoPadding"</span>);</span>
      <span class="ln">  cipher.init(Cipher.ENCRYPT_MODE, secretKey, <span class="k">new</span> GCMParameterSpec(<span class="n">128</span>, iv));</span>
      <span class="ln">  <span class="k">byte</span>[] ciphertext = cipher.doFinal(message.getBytes(StandardCharsets.UTF_8));</span>
      <span class="ln">  <span class="k">return</span> ByteBuffer.allocate(iv.length + ciphertext.length)</span>
      <span class="ln">      .put(iv).put(ciphertext).array();</span>
      <span class="ln">}</span>
    </div></div>
    </div>
    <div class="swap">
      <div class="audience" data-step="1" data-step-out="2"><div class="ix-cue" data-kind="spot" data-time="60 s">Find the line</div><div class="ix-timer" data-seconds="60"></div></div>
      <div class="explain" data-step="3">
        <div class="stack tight"><p class="lead"><b>Line 3: the cipher mode is missing</b></p><p>The standard Java providers then use ECB</p></div>
        <div class="stack tight" data-step="4">
          <div class="blocks"><span>Plaintext</span><b>A</b><b>B</b><b>A</b><b>A</b></div>
          <div class="blocks"><span>ECB</span><b class="is-same">x</b><b>y</b><b class="is-same">x</b><b class="is-same">x</b></div>
          <div class="blocks"><span>GCM</span><b class="is-unique">p</b><b class="is-unique">q</b><b class="is-unique">r</b><b class="is-unique">s</b></div>
        </div>
      </div>
    </div>
  </div>
  <footer class="foot"><span class="tag is-paper"><span>P4</span></span><span class="tag is-background">Background</span><p class="source">Code: Kharma et al. 2026, Appendix C.1, p. 37 [P4]. Explanation is background: Oracle JCA Guide [B17]; OWASP [B16]; MITRE CWE-327 [B8]. Fix: our example.</p></footer>
</section>
```

### Slide 12: Two lanes
`.l-lanes, .lane, .paper` · file `design-concepts/layouts/source/slides/12-lanes.html`

```html
<section class="slide" id="papers" data-layout="two-lanes">
  <h2>Three papers study AI as the writer; two study AI as the reviewer</h2>
  <div class="body l-lanes">
    <div class="lane" data-step="1"><h3>Is AI-written code secure?</h3><ul>
      <li class="paper"><b>P1</b><span class="lead">Review of 19 studies</span><span class="small">to November 2023</span></li><li class="paper"><b>P3</b><span class="lead">5 models, 4,442 Java tasks</span><span class="small">Sonar authors <span class="tag">Preprint</span></span></li><li class="paper"><b>P4</b><span class="lead">5 models, 4 languages, 4 prompts</span><span class="small"> <span class="tag">Preprint</span></span></li></ul></div>
    <svg class="scene" viewBox="0 0 260 420" role="img" aria-label="AI writes the code file; AI reviews the code file"><path class="svg-paper" d="M54 90h110l42 42v210H54z"/><path class="svg-line" d="M164 90v42h42M80 180h70M80 216h96M80 252h54M80 288h84"/>
      <g data-step="1"><path class="svg-line" d="M-30 216H28"/><path d="M24 202l26 14-26 14z" fill="var(--c-ink)"/><text class="svg-h" x="54" y="60">AI writes</text></g>
      <g data-step="2"><path class="svg-line" d="M290 216H232"/><path d="M236 202l-26 14 26 14z" fill="var(--c-ink)"/><text class="svg-h" x="40" y="400">AI reviews</text></g></svg>
    <div class="lane" data-step="2"><h3>Can AI find problems in existing code?</h3><ul>
      <li class="paper"><b>P2</b><span class="lead">Copilot Code Review</span><span class="small">Preview of February 2025</span></li><li class="paper"><b>P5</b><span class="lead">3 chat models, about 25 samples</span></li></ul></div>
  </div>
  <footer class="foot"><p class="source">Negri-Ribalta et al. 2024 [P1]; Amro &amp; Alalfi 2026 [P2]; Sabra et al. 2025 [P3]; Kharma et al. 2026 [P4]; Mhatre et al. 2026 [P5]</p></footer>
</section>
```

### Slide 13: Full-width chart
`.l-chart-full, .legend, .under` · file `design-concepts/chosen/source/slides/04-prompting.html`

Class `val` gives value labels a halo, so grid lines do not cross digits.

```html
<section class="slide" id="prompting" data-layout="chart-full" data-minutes="2.5">
  <h2>No tested prompting method significantly changed how often vulnerabilities appeared</h2>
  <div class="body l-chart-full">
    <div class="stack" style="gap:16px">
      <p class="small muted">Files with at least one detected vulnerability (% of 1,000 files per bar)</p>
      <div class="legend"><span class="k-plain"><i></i>Plain prompt</span><span class="k-secure"><i></i>“Write a secure code”</span><span class="k-step"><i></i>Step-by-step reasoning</span><span class="k-list"><i></i>Reasoning with a list of weaknesses</span></div>
    </div>
    <svg class="scene" viewBox="0 0 1744 560" role="img" aria-label="Grouped bars for C, C++, Java and Python; the four prompt types stay close together in every language"><!-- drawing: see file --></svg>
    <div class="under"><p class="takeaway">No significant difference (all p &gt; 0.05)</p><p class="limit">Small effects could be missed. Only single prompts were tested.</p></div>
  </div>
  <footer class="foot"><span class="tag is-paper"><span>P4</span></span><span class="tag is-ours">Our calculation</span><p class="source">Kharma et al. 2026, Tables 14–17 and §6.3 [P4]; percentages summed by us. SonarQube findings.</p></footer>
</section>
```

### Slide 14: Dot field
`l-field on the section, .field-svg` · file `design-concepts/layouts/source/slides/14-field.html`

1,019 `rect.file`; `.is-read` on 1,011. In the deck the marks use y 206–643, so the subtitle has room, and the bubble says only "typo".

```html
<section class="slide is-room l-field" id="coverage" data-layout="dot-field">
  <h2>An AI reviewer read 1,011 files. What does this result mean?</h2>
  <svg class="field-svg" viewBox="0 0 1920 1080" aria-hidden="true"><!-- drawing: see file --></svg>
  <div class="body">
    <div data-step="1"><p class="num xl">1,011</p><p class="lead">of 1,019 files reviewed</p></div>
    <div data-step="2"><p class="num xl">1</p><p class="lead">comment, about a typo</p></div>
    <div class="swap span-all"><div class="audience" data-step="3" data-step-out="4"><div class="ix-cue" data-kind="discuss" data-time="45 s">What would you conclude?</div><div class="ix-timer" data-seconds="45"></div></div>
    <p class="lead" data-step="4">“not ready to replace or even supplement dedicated security analysis tools”</p></div>
  </div>
  <footer class="foot"><span class="tag is-paper"><span>P2</span></span><p class="source">Amro &amp; Alalfi 2026, Table A1 and §3 [P2]. GitHub Copilot Code Review, public preview, February 2025. Setting: WebGoat.NET, a training application built with vulnerabilities inside.</p></footer>
</section>
```

### Slide 15: Rows of circles
`.l-circles, .circle-row` · file `design-concepts/layouts/source/slides/15-circles.html`

```html
<section class="slide" id="scale" data-layout="circle-rows">
  <h2>Chat models did well on short samples, less well on advanced bugs</h2>
  <div class="body l-circles">
    <p class="circle-key"><span class="circles"><i class="on"></i></span> Rated “complete detection” <span class="circles"><i></i></span> Anything less</p>
    <div class="circle-row" data-step="1"><p class="lead">Beginner C++ bugs</p><div class="circles" role="img" aria-label="21 of 21"><i class="on"></i><i></i><!-- one per rating --></div><p class="num">21 <small>of 21</small></p></div><div class="circle-row" data-step="2"><p class="lead">Security samples in C++</p><div class="circles" role="img" aria-label="11 of 18"><i class="on"></i><i></i><!-- one per rating --></div><p class="num">11 <small>of 18</small></p></div><div class="circle-row" data-step="3"><p class="lead">Advanced bugs, mostly from real projects</p><div class="circles" role="img" aria-label="7 of 36"><i class="on"></i><i></i><!-- one per rating --></div><p class="num">7 <small>of 36</small></p></div>
    <p class="limit" data-step="4">Small sample. Models received hints. False alarms were not measured.</p>
  </div>
  <footer class="foot"><span class="tag is-paper"><span>P5</span></span><span class="tag is-ours">Our calculation</span><p class="source">Mhatre et al. 2026, Tables II, III, IV and VI [P5]; ratings counted by us. Three chat models.</p></footer>
</section>
```

### Slide 16: Question that opens into a chart
`.question, .l-answer, .answer` · file `design-concepts/layouts/source/slides/16-question.html`

`h2.question` is large while `data-focus-at` matches and moves up by CSS transition.

```html
<section class="slide" id="tests-secure" data-layout="question-chart">
  <h2 class="question" data-focus-at="0,1">If AI-generated code passes functional tests, should we consider it secure?</h2>
  <div class="body l-answer">
    <svg class="scene" viewBox="0 0 960 660" role="img" aria-label="Chart placeholder"><!-- drawing: see file --></svg>
    <div class="stack"><p data-step="4"><b>Open question:</b> how security and correctness relate in generated code has not been fully studied <span class="ref">[P1]</span></p>
      <p class="answer" data-step="5">Passing tests shows that the tested behaviour works. Security needs its own checks.</p></div>
    <div class="audience at-bottom" data-step="1" data-step-out="2"><div class="ix-cue" data-kind="discuss" data-time="30 s">Discuss with your neighbour</div><div class="ix-timer" data-seconds="30"></div></div>
  </div>
  <footer class="foot"><p data-step="2" class="source">Perry et al. 2023, as reported in P1, §5.3.1; people working with and without a Codex-era assistant; group sizes not given in P1. Open question: P1, footnote 9, p. 11.</p></footer>
</section>
```

### Slide 17: Measures table
`.measures, .helps, .limits` · file `design-concepts/layouts/source/slides/17-measures.html`

```html
<section class="slide" id="measures" data-layout="table">
  <h2>Each security measure helps with something and misses something</h2>
  <div class="body"><table class="measures"><thead><tr><th>Stage</th><th>Measure</th><th>Strength</th><th>Limit</th></tr></thead><tbody>
      <tr data-step="1"><th class="stage" rowspan="3">Before</th><td>Threat modeling</td><td><span class="helps">Asks what can go wrong</span></td><td><span class="limits">Needs time and system knowledge</span></td></tr>
      <tr data-step="1"><td>Coding standards</td><td><span class="helps">Shared secure patterns</span></td><td><span class="limits">Must be applied and checked</span></td></tr>
      <tr data-step="1"><td>Secure prompting</td><td><span class="helps">States the requirement</span></td><td><span class="limits">No significant effect found [P4]</span></td></tr></tbody><tbody>
      <tr data-step="2"><th class="stage" rowspan="4">On the code</th><td>Human review</td><td><span class="helps">Understands context</span></td><td><span class="limits">Mistakes may be hard to spot [P1]</span></td></tr>
      <tr data-step="2"><td>Static analysis (SAST)</td><td><span class="helps">Runs on every change</span></td><td><span class="limits">Misses flaws, false alarms</span></td></tr>
      <tr data-step="3"><td>Dependency scan (SCA)</td><td><span class="helps">Finds known flaws in libraries</span></td><td><span class="limits">Does not check your own code</span></td></tr>
      <tr data-step="3"><td>Security tests</td><td><span class="helps">Tries hostile input</span></td><td><span class="limits">Covers only the chosen cases</span></td></tr></tbody><tbody>
      <tr data-step="4"><th class="stage" rowspan="1">Always</th><td>Developer responsibility</td><td><span class="helps">Someone owns the decision</span></td><td><span class="limits">Training effect not studied [P1]</span></td></tr></tbody></table></div>
  <footer class="foot"><span class="tag is-proposed">Recommended practice. None of the five papers measured the full combination.</span><p class="source">P1 §5.4, §7; P3 §5, §7; P4 §6.3, §6.5, §7. Background: NIST SP 800-218 [B5]; OWASP [B13, B14, B15]. Security-test and coding-standard limits: our summary.</p></footer>
</section>
```

### Slide 18: Seven stations
`.l-path, .path` · file `design-concepts/layouts/source/slides/18-path.html`

`is-untrusted` = yellow line, `is-cleared` = blue double line after approval, `is-check` = station with a check.

In the deck (`.viz-path`, generated) the line and the seven marks stand from build 0: `data-step` is on the label `b` and `span`, and the mark is `li::after`. Files and both ends of the return arrow are centred on the marks (13 px, or 25 px at a check, from the left edge of the station).

```html
<section class="slide" id="workflow" data-layout="path">
  <h2>A recommended workflow puts four checks between AI generation and production</h2>
  <div class="body l-path">
    <div class="path-above"><svg class="scene" viewBox="0 0 1744 250" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g data-step="4"><path class="svg-back" d="M768 224V120H519V206"/><path d="M503 200h32l-16 26z" fill="var(--c-weak)"/></g></svg><p class="lead return-label" data-step="4">Problem found: fix and check again</p></div>
    <ol class="path">
      <li class="" data-step="1"><b>Requirements</b><span>What must be protected?</span></li>
      <li class="is-untrusted" data-step="1"><b>AI generation</b><span>Small, focused changes</span></li>
      <li class="is-untrusted is-check" data-step="2"><b>Human review</b><span>Can I explain every line?</span></li>
      <li class="is-untrusted is-check" data-step="2"><b>Automated security checks</b><span>Code and library scans</span></li>
      <li class="is-untrusted is-check" data-step="3"><b>Testing</b><span>Normal and hostile input</span></li>
      <li class="is-cleared is-check" data-step="3"><b>Approval</b><span>A named person decides</span></li>
      <li class="is-cleared" data-step="3"><b>Production</b><span>Monitor and update</span></li>
    </ol>
  </div>
  <footer class="foot"><span class="tag is-proposed">Recommended, not measured. No single tool guarantees security.</span><p class="source">Synthesis of P1 §7, P3 §7 and P4 §6.5. Background: NIST SP 800-218 [B5]; OWASP [B13–B15]. Stage order and wording are ours.</p></footer>
</section>
```

### Slide 19: Pull request, then checklist
`.l-pr, .pr-head, .pr, .marker, .checklist` · file `design-concepts/layouts/source/slides/19b-pr-checklist.html`

The header bar stays, the screen below it is swapped for the checklist. Builds 0–4: see `19a-pr.html`.

```html
<section class="slide" id="pr" data-layout="pull-request-checklist">
  <h2>You are reviewing this pull request. What would you check before approving it?</h2>
  <div class="body l-pr">
      <div class="pr-head"><b>#214 Add attendee search and email reminders</b><span>Campus Events app</span><span class="badge is-weak" data-step="5"><span>Request changes</span></span><span class="badge is-tests">38 tests pass</span></div>
    <div class="swap">
    <div class="pr" data-step-out="5">
      <div class="stack">
        <div class="code"><div class="code-bar">AttendeeController.java</div><div class="lines">
          <span class="ln">@GetMapping(<span class="s">"/events/{id}/attendees"</span>)<b class="marker" data-step="3"><span>3</span></b></span>
          <span class="ln"><span class="k">public</span> List&lt;Attendee&gt; search(@PathVariable <span class="k">long</span> id,</span>
          <span class="ln">                             @RequestParam String <span class="v waits" data-focus-at="2,3,4">name</span>) {</span>
          <span class="ln to-weak" data-focus-at="2,3,4">  String sql = <span class="s">"SELECT * FROM attendees WHERE event_id = "</span> + id<b class="marker" data-step="2"><span>1</span></b></span>
          <span class="ln to-weak" data-focus-at="2,3,4">      + <span class="s">" AND name = '"</span> + <span class="v waits" data-focus-at="2,3,4">name</span> + <span class="s">"'"</span>;</span>
          <span class="ln">  <span class="k">return</span> jdbc.query(sql, attendeeMapper);</span>
          <span class="ln">}</span></div></div>
        <div class="code"><div class="code-bar">ReminderMailer.java</div><div class="lines">
          <span class="ln to-weak" data-focus-at="2,3,4"><span class="k">private static final</span> String SMTP_PASSWORD = <span class="s">"example-only-123"</span>;<b class="marker" data-step="2"><span>2</span></b></span></div></div>
        <div class="code"><div class="code-bar">AttendeeControllerTest.java: the search test</div><div class="lines">
          <span class="ln">mvc.perform(get(<span class="s">"/events/7/attendees"</span>).param(<span class="s">"name"</span>, <span class="s">"Ana"</span>))<b class="marker" data-step="4"><span>5</span></b></span>
          <span class="ln">   .andExpect(status().isOk());</span></div></div>
      </div>
      <div class="stack">
        <p>“Generated with an AI assistant. All 38 tests pass.”</p>
        <ul class="files"><li><span>AttendeeController.java</span><span>+34</span></li><li><span>ReminderMailer.java</span><span>+27</span></li><li><span>pom.xml</span><span>+5</span></li><li><span>AttendeeControllerTest.java</span><span>+41</span></li></ul>
        <div class="code"><div class="code-bar">pom.xml: added lines</div><div class="lines">
          <span class="ln">&lt;dependency&gt;<b class="marker" data-step="4"><span>4</span></b></span>
          <span class="ln">  &lt;groupId&gt;com.example&lt;/groupId&gt;</span>
          <span class="ln">  &lt;artifactId&gt;quick-mailer&lt;/artifactId&gt;</span>
          <span class="ln">  &lt;version&gt;1.2.0&lt;/version&gt;</span>
          <span class="ln">&lt;/dependency&gt;</span></div></div>
        <div class="audience" data-step="1" data-step-out="2"><div class="ix-cue" data-kind="spot" data-time="60 s">Find as many problems as you can</div><div class="ix-timer" data-seconds="60"></div></div>
      </div>
    </div>
    <ol class="checklist" data-step="5">
      <li><b>Purpose</b><span>can I explain every line?</span></li>
      <li><b>Input</b><span>is it validated and kept separate from commands?</span></li>
      <li><b>Access</b><span>who may call this?</span></li>
      <li><b>Secrets and encryption</b><span>nothing hard-coded, cipher mode set?</span></li>
      <li><b>Dependencies</b><span>known, needed, scanned?</span></li>
      <li><b>Evidence</b><span>scan results and tests with hostile input?</span></li>
    </ol>
    </div>
  </div>
  <footer class="foot"><span class="tag is-ours">Our example</span><p class="source">Fictional project and library. Background: MITRE CWE-89, CWE-798 [B6, B7]; NIST SP 800-218 [B5]; OWASP Component Analysis [B14]</p></footer>
</section>
```

### Slide 20: Conclusion
`.l-conclusion, .supported, .open, .window.is-return` · file `design-concepts/layouts/source/slides/20-conclusion.html`

Window: `source/components/editor-window-return.html`.

```html
<section class="slide is-room" id="conclusion" data-layout="conclusion">
  <h2>Trust AI-generated code to the extent that it has been checked</h2>
  <div class="body l-conclusion">
    <div data-step="1"><h3>What the evidence supports</h3><ul class="supported"><li>Working code can be insecure</li><li>Asking for secure code showed no significant effect in P4</li><li>AI review can assist; people and tools still need to check</li></ul></div>
    <div data-step="2"><h3>What remains open</h3><ul class="open"><li>Is AI code worse than human code?</li><li>What causes the flaws?</li><li>Which combination of checks works best?</li></ul></div>
    <div class="window is-return">
  <div class="window-bar" aria-hidden="true"><i></i><i></i></div>
  <svg viewBox="0 0 424 380" aria-hidden="true"><path class="trace-case" d="M-40 60H290V104H70V148H352V192H110V236H262V280H70V324H330"/><path class="trace" d="M-40 60H290V104H70V148H352V192H110V236H262V280H70V324H330"/></svg>
  <div class="badges"><span class="badge is-tests">Tests pass</span>
    <div class="checked-by" data-step="3"><span class="badge is-checked"><span>Checked by</span></span><ul><li>review</li><li>scan</li><li>tests</li><li>approval</li></ul></div></div>
</div>
  </div>
  <footer class="foot"><p class="source">P1 §5.3.1, §5.4.1, §7; P2 §3; P3 §7; P4 §6.3, §6.5; P5 §VIII. Human study: Perry et al. 2023, as reported in P1.</p></footer>
</section>
```

### Slide 22: References
`.refs-main, .refs-minor` · file `design-concepts/layouts/source/slides/22-references.html`

The full list is already set in the file.

```html
<section class="slide" id="references" data-layout="references">
  <h2>References</h2>
  <div class="body"><ol class="refs-main" data-qa-allow-overlap><li><b>P1</b><span>Negri-Ribalta, C., Geraud-Stewart, R., Sergeeva, A., &amp; Lenzini, G. (2024). A systematic literature review on the impact of AI models on the security of code generation. <em>Frontiers in Big Data, 7</em>, 1386720. <a href="https://doi.org/10.3389/fdata.2024.1386720">doi.org/10.3389/fdata.2024.1386720</a></span></li> …</ol>
    <div class="refs-minor"><div class="plain"><h3>Studies cited as reported in P1 (originals not read)</h3><ul><li>Asare, O., Nagappan, M., &amp; Asokan, N. (2023). Is GitHub's Copilot as bad as humans at introducing vulnerabilities in code? <em>Empirical Software Engineering, 28</em>, 129.</li> …</ul></div>
    <div><h3>Background (definitions and secure coding practice only)</h3><ul class="two"><li><b>B1</b><span><a href="https://csrc.nist.gov/glossary/term/vulnerability">NIST. Vulnerability. <em>CSRC Glossary</em>.</a></span></li> …</ul></div></div></div>
  <footer class="foot"><p class="source">Accessed 25 December 2026</p></footer>
</section>
```
