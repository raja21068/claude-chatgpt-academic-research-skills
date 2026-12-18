---
name: differentiated-materials
description: Adapts one source lesson, handout or reading into differentiated versions: adjusted reading level, a version for English-language learners, a screen-reader-friendly / alt-text-complete version, and a version with built-in scaffolding (worked example, sentence starters, chunked steps) for students who need more support. Use when the user says "differentiate this", "make this accessible", "simplify for ELL students", "reading level", or supplies a lesson/handout and a target group.
argument-hint: '[source material] [--target reading-level|ell|accessible|scaffolded] [--grade-level N]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# Differentiated and Accessible Materials

Take one lesson or handout and produce the reading-level, language and format variants your actual class needs, without three times the work.

## Context: $ARGUMENTS

## What you need from the user (ask once, briefly, if missing)
1. The source material (lesson, handout, slide text, reading).
2. Which variant(s) are needed: reading-level adjustment (and target level), English-language-learner support, accessibility (screen reader / alt text / structure), scaffolded version for students needing more support — or more than one.
3. What must stay identical across all versions: the core content and the assessment, so no version is learning less, only learning it differently.

## Core rule
**Differentiation changes the path, not the destination.** Every version must let a student reach the same learning objective. A simplified version that quietly drops the hard idea is not differentiation, it's a different, lesser lesson — flag this if the source material's own difficulty seems to BE the learning objective (e.g. reading a primary source in its original, difficult language), rather than simplifying it anyway.

## Steps, by variant

### Reading-level adjustment
1. Identify sentences carrying the core idea vs. sentences that are ornamental or context-setting.
2. Shorten sentence length and reduce subordinate clauses; keep domain-specific vocabulary intact but define it on first use, rather than replacing it with a vaguer synonym.
3. Check the result against the target grade level (state which readability heuristic was used, e.g. average sentence length and syllables per word) and report the before/after estimate.

### English-language-learner support
1. Add a short glossary of domain terms with plain-language definitions and, if useful, a cognate note.
2. Replace idioms and culturally-specific references with literal phrasing, or keep the idiom and add a one-line gloss.
3. Add visual or structural supports: numbered steps, bolded key terms, a diagram description.

### Accessibility
1. Ensure a clean heading structure (so screen readers can navigate it): one H1, nested H2/H3, no heading skipped.
2. Write alt text for every figure/image described in the source: what the image shows AND what point it is making (not just "a chart").
3. Avoid meaning carried by color alone; avoid instructions that rely on spatial position ("see the box on the right").
4. Check that any table has proper headers and reads sensibly cell-by-cell, not only as a 2D grid.

### Scaffolded version (more support, same objective)
1. Add one fully worked example immediately before the first unscaffolded problem.
2. Break multi-step tasks into explicit numbered sub-steps with a checkpoint question after each.
3. Add sentence starters for any open-ended writing or discussion task.
4. Add a "if you're stuck" box with one hint per common failure point, not the answer.

## Output format
Produce each requested variant as a separate, complete document, not a diff — a teacher should be able to hand either version to a student as-is. End with:
```
## What stayed the same across all versions
- Learning objective: ...
- What's assessed: ...
## What changed
- <variant>: <specifically what changed and why>
```

## Quality bar
- The learning objective and what's assessed are identical across every variant.
- Reading-level claims are backed by a stated method, not asserted without basis.
- Every image/figure in an accessible version has alt text that includes the image's point, not just its subject.

