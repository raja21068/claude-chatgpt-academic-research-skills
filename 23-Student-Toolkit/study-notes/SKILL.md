---
name: study-notes
description: "Turns lecture slides, a transcript, or a reading into short structured notes, question-and-answer flashcards, and a mixed practice quiz with an answer key, plus a spaced review plan. Weighted toward self-testing rather than summaries, because the learning-science evidence rates practice testing and spaced practice far above rereading and summarising. Works only from the material provided. Use when the user says \"make study notes\", \"turn these slides into flashcards\", \"quiz me on this lecture\", or \"help me revise for my exam\"."
argument-hint: '[slides, transcript or reading] [--exam-date YYYY-MM-DD] [--cards N]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# Study Notes and Self-Test

Turn lecture slides or a reading into short structured notes, flashcards, and a practice quiz you can test yourself with.

## Context: $ARGUMENTS

## Grounded in
- **Some study methods work much better than others.** Dunlosky et al. (2013, *Psychological Science in the Public Interest* 14(1)) reviewed ten common techniques. Practice testing and spacing study over time were rated high utility. Highlighting, rereading and summarising were rated low utility. So this skill keeps notes short and puts most of its effort into questions.
- **Retrieval practice.** Roediger & Karpicke (2006, *Psychological Science* 17(3)) found that practising recall produced better retention a week later than restudying the same material.
- **Students already do this with AI.** About 30% of US undergraduates use AI to summarise lectures (Tyton Partners student survey). This skill turns that habit into one that the evidence supports better.

## What you need from the user (ask once, briefly, if missing)
The lecture slides, transcript, or reading (paste or attach), the course, and the exam date if there is one.

## Steps
1. **Read only what was given.** Work only from the provided material. Do not add facts from outside it. If something seems missing or wrong, flag it as a question for the lecturer instead of filling the gap.
2. **Short structured notes.** One page at most: the 5-8 key ideas, each in one or two sentences, with the definitions and formulas exactly as the source states them. Mark each with the slide or page it came from.
3. **Flashcards as questions.** Write cards as questions that require recall ("Why does X cause Y?"), not cue words. Mix definition, explanation and application cards. Every card cites its slide or page.
4. **Practice quiz.** 8-12 mixed questions, ordered easy to hard, including at least two that ask the student to apply an idea to a new example. Put the answer key, with a one-line explanation and source reference per answer, at the end, separated from the questions.
5. **Spaced review plan.** If an exam date is given, schedule short self-test sessions spread out before it (for example after 1, 3, and 7 days), not one long session the night before.
6. **Self-critique before returning:** (a) Is every note, card and answer traceable to a slide or page of the given material? Remove anything that isn't. (b) Do the cards make the student recall, or just recognise? Rewrite recognition cards. (c) Are the notes short enough that the student will spend more time testing than rereading? State what changed.

## Worked mini-example
**Source slide 4:** "Osmosis: movement of water across a semi-permeable membrane from low to high solute concentration."

**Weak card:** `Osmosis -> water movement` (recognition only)

**Better cards:**
- Q: In which direction does water move during osmosis, and why? A: From low to high solute concentration, across a semi-permeable membrane. (slide 4)
- Q: A cell is placed in very salty water. What happens to it, and why? A: Water leaves the cell toward the higher solute concentration, so the cell shrinks. (applies slide 4)

## Output format
```
# Study pack: <lecture or reading>
## Notes (one page, with slide/page refs)
## Flashcards (Q / A / source)
## Practice quiz (questions only)
## Answer key (answer, one-line why, source)
## Review plan
## Flagged for the lecturer (gaps or possible errors in the source)
## What changed on self-check
```

## Quality bar
- Nothing in the pack comes from outside the given material without being flagged.
- At least two thirds of the pack is questions, not summary.
- Every card and answer has a slide or page reference.
- The answer key is separate from the questions.
