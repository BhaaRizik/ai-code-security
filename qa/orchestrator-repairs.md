# Orchestrator review, round 1 (25 Dec 2026, before pa-qa)
1. **Answer leaks (critical).** Source lines name the weakness while the audience is still working:
   slide 5 ("MITRE CWE-22, Path Traversal"), slide 11 (OWASP Cryptographic Storage, CWE-327, "Fix"), slide 19 (CWE-89, CWE-798, Component Analysis).
   Show only the neutral part from build 0 ("Our example" / "Code: Kharma et al. 2026, Appendix C.1, p. 37 [P4]" / "Fictional project and library") and reveal the background sources with the build that names the weakness (5: B5; 11: B3; 19: B2). Check all other question slides (14, 16) for the same problem, and the overview/presenter "next" is fine.
2. **Slide 18 geometry.** The return arrow starts right of the "Automated security checks" station and ends in mid-air above "Human review". Both ends must sit on their stations; the travelling file must align with the station centres.
3. **Slide 18 title** claims "a check at every stage"; the drawing shows four checks. New title: "A recommended workflow puts four checks between AI generation and production". Update storyline.md, notes and presenter guide where the old wording appears (the notes' "a check at each stage" too).
4. **Slide 18 build 0** is empty: show the line and the seven unlabelled station marks from the start.
5. **Slide 10 final frame:** the input chip under the safe query is detached. Connect it visibly to the `?` slot (place it beside or under the slot with a connector), same in build 8.
6. **Slide 14:** subtitle is squeezed between title and field; "1 comment, about a typo" appears twice. Give the title block room (narrower field or fewer px per row, still 1,019 marks) and reduce the callout to the word "typo".
7. **Slide 6:** the Repeat arrow has thin vertical and thick horizontal strokes; make them equal.
8. **Slide 4:** use a true minus sign everywhere outside code; remove the clipped dot slivers beside "someone else's account".
9. **Slide 20 build 0** nearly empty: show the two column headings from the start.
