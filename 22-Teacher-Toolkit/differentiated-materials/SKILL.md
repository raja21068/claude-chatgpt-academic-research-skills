---
name: differentiated-materials
description: "Adapts one source lesson, handout or reading into differentiated versions: adjusted reading level, a version for English-language learners, a screen-reader-friendly / alt-text-complete version (WCAG-grounded, not theory-dependent), and a scaffolded version using the well-supported worked-example effect. Use when the user says \"differentiate this\", \"make this accessible\", \"simplify for ELL students\", \"reading level\", or supplies a lesson/handout and a target group."
argument-hint: '[source material] [--target reading-level|ell|accessible|scaffolded] [--grade-level N]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# Differentiated and Accessible Materials

Take one lesson or handout and produce the reading-level, language and format variants your actual class needs, without three times the work — and without overselling what differentiation theory can promise.

## Context: $ARGUMENTS

## Grounded in, and an honest caveat
The accessibility variant follows WCAG-style, structure-based guidance (heading hierarchy, alt text, not conveying meaning by color alone) — this is well-established and not theory-dependent. The scaffolded variant leans on the **worked-example effect** from cognitive load theory (Sweller and colleagues): novices learn a procedure faster from a fully worked example followed by a similar problem than from the problem alone, which is why step 4 below requires one worked example immediately before the first unscaffolded problem. For the broader claim that differentiating instruction by itself improves learning (the Universal Design for Learning framework, CAST), the evidence is contested: a 2024 critical review (Boysen) found CAST's own cited studies offer weak support, and a 2025 follow-up found only about 1% of CAST's cited sources were neuroscience despite neuroscience framing much of the guidance. This skill therefore treats UDL as a useful organizing checklist, not as a proven method, and leans on the better-supported pieces (worked examples, WCAG structure) for its actual recommendations.

## What you need from the user (ask once, briefly, if missing)
(see Steps — most needed inputs are gathered inline)

## Steps
1. **Identify sentences carrying the core idea vs. sentences that are ornamental or context-setting**, for the reading-level pass.
2. **Reading-level adjustment:** shorten sentence length and reduce subordinate clauses; keep domain-specific vocabulary intact but define it on first use, rather than replacing it with a vaguer synonym. Report the before/after estimate against a named readability heuristic (e.g. average sentence length and syllables per word) — state the method used, don't assert a grade level without it.
3. **English-language-learner support:** add a short glossary of domain terms with plain-language definitions; replace idioms and culturally-specific references with literal phrasing, or keep the idiom and add a one-line gloss; add visual/structural supports (numbered steps, bolded key terms).
4. **Scaffolded version:** add one fully worked example immediately before the first unscaffolded problem (the worked-example effect above); break multi-step tasks into explicit numbered sub-steps with a checkpoint question after each; add sentence starters for open-ended writing or discussion; add an "if you're stuck" box with one hint per common failure point, not the answer.
5. **Accessibility:** ensure a clean heading structure (one H1, nested H2/H3, no skipped level); write alt text for every figure that states what it shows AND the point it is making, not just its subject; avoid meaning carried by color alone or by spatial position ("the box on the right"); check tables have proper headers and read sensibly cell by cell.
6. **Core rule check:** confirm the learning objective and what's assessed are identical across every variant produced — differentiation changes the path, not the destination. If the source material's own difficulty IS the learning objective (e.g. reading a primary source in its original, difficult language), flag this rather than simplifying it anyway.
7. **Self-critique before returning:** for the reading-level and ELL versions, re-check that no domain-specific vocabulary was quietly dropped rather than defined — that would simplify the task, not the language. For the accessible version, re-check every image has alt text that includes its point, not only its subject.

## Worked mini-example
**Source sentence:** "The algorithm's amortized complexity, despite occasional costly resizing operations, remains O(1) per insertion when averaged across the full sequence of operations."

**Reading-level pass (keeps the term, shortens the sentence):** "The algorithm sometimes needs a costly resize. But averaged over many insertions, each insertion still costs O(1) time. This is called 'amortized' complexity."

**What this avoids:** replacing "amortized" with a vaguer phrase like "overall" complexity — that would drop the actual concept being taught, which fails the self-critique check in step 7.

## Output format
Produce each requested variant as a separate, complete document, not a diff. End with:
```
## What stayed the same across all versions
- Learning objective: ...
- What's assessed: ...
## What changed
- <variant>: <specifically what changed and why>
## Self-check: vocabulary dropped vs. defined (reading-level/ELL), alt text completeness (accessible)
```

## Quality bar
- The learning objective and what's assessed are identical across every variant.
- Reading-level claims are backed by a stated method, not asserted without basis.
- Domain vocabulary is defined, never quietly dropped, in the reading-level and ELL versions.
- Every image/figure in an accessible version has alt text that includes the image's point, not just its subject.
