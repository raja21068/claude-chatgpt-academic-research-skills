---
name: literature-review-matrix
description: "Builds a literature review matrix from papers the student supplies: one row per paper (question, method, data, key finding, limitation), then a concept-centric synthesis that groups papers by idea, marks agreements, contradictions and gaps, and suggests where the student's own work could fit. Never invents or adds papers, because chat models fabricate citations. Use when the user says \"literature review\", \"compare these papers\", \"build a lit review matrix\", \"find the research gap\", or uploads several papers for a thesis or review."
argument-hint: '[papers as PDFs, abstracts, or notes] [--question "your research question"]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# Literature Review Matrix

Turn a stack of papers you've already found into a comparison matrix, grouped by concept, with the gaps and disagreements marked.

## Context: $ARGUMENTS

## Grounded in
- **Organise by concept, not by author.** Webster & Watson (2002, *MIS Quarterly* 26(2)) argue that a good review is concept-centric, and recommend a concept matrix (papers against key concepts) to see what is covered and what is missing. Writing paper-by-paper summaries is the most common weak review.
- **Never trust a chatbot's citations.** Walters & Wilder (2023, *Scientific Reports* 13) checked references produced by ChatGPT for literature reviews: 55% of GPT-3.5's citations and 18% of GPT-4's were fabricated. So this skill works only from papers you provide and never adds new ones.
- **This is the use PhD students find most acceptable.** In Nature's survey of almost 3,800 PhD students, literature searching and summarising was the AI use most often seen as acceptable, while uploading unpublished data was flagged as a confidentiality risk.
- **The gap is still your call.** The skill points to candidate gaps; deciding which one your thesis addresses is a judgement that belongs to you and your supervisor.

## What you need from the user (ask once, briefly, if missing)
The papers (PDFs, or at least abstract plus methods and results), your research question or topic, and the 3-6 concepts or variables you care about if you already know them.

## Steps
1. **Use only the supplied papers.** Never add, suggest from memory, or cite a paper that was not provided. If the set looks thin, say which kinds of papers seem missing, as search terms, not as invented references.
2. **Extract one row per paper.** Columns: full reference as given, research question, method, data or sample, key finding (with page or section), stated limitation. If a field isn't in the text provided, write "not stated" rather than guessing.
3. **Build the concept matrix.** Identify the 4-8 concepts that recur across papers, then mark which paper addresses which concept.
4. **Synthesise by concept.** For each concept, write a short paragraph: where papers agree, where they disagree and possible reasons (different methods, samples, settings), and how strong the evidence is.
5. **Mark gaps.** List empty or thin cells in the matrix, contradictions nobody has resolved, and methods or settings no paper has tried. Phrase them as candidate gaps for the student to check, not as confirmed ones.
6. **Self-critique before returning:** (a) Is every claim traceable to a specific paper in the set, with a page or section where possible? (b) Did any reference, author name or finding appear that was not in the supplied papers? Remove it. (c) Is the synthesis grouped by concept, or has it slipped back into paper-by-paper summaries? State what changed.

## Worked mini-example
**Paper-by-paper (weak):** "Smith (2021) studied X. Lee (2022) studied X. Khan (2023) studied X."

**Concept matrix (better):**
| Paper | Privacy | Accuracy | Real-world data |
|---|---|---|---|
| Smith 2021 | yes | yes | no |
| Lee 2022 | no | yes | yes |
| Khan 2023 | yes | yes | no |

**Synthesis:** All three report accuracy, but only Lee uses real-world data, and Lee does not address privacy. **Candidate gap:** no paper in this set tests a privacy-preserving method on real-world data. Check this with a targeted search before claiming it.

## Output format
```
# Literature review matrix: <topic>
## Paper table (reference, question, method, data, key finding + page, limitation)
## Concept matrix (papers x concepts)
## Synthesis by concept
## Candidate gaps (to verify)
## Suggested search terms for what seems missing
## What changed on self-check
```

## Quality bar
- Zero references, authors or findings that were not in the supplied papers.
- "Not stated" is used instead of guessing missing fields.
- The synthesis is organised by concept.
- Gaps are labelled as candidates to verify, not as facts.
