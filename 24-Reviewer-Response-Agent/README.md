# Reviewer Response Agent V1

**Revision closure and consistency** — a standalone post-peer-review agent, separate from Paper Writing Agent and Beihang Referee.

[Download the complete V1 package](Reviewer-Response-Agent-V1.zip) · [SKILL.md](SKILL.md) · [MASTER_PROMPT.md](MASTER_PROMPT.md)

## Research workflow position

| Stage | Responsibility |
|---|---|
| Writing | Draft a manuscript from verified evidence |
| Review | Identify weaknesses and challenge claims |
| Revision | Resolve reviewer comments, verify changes, and close the revision |

## Revision workflow

```mermaid
flowchart TD
    A[Editor decision and reviewer comments] --> B[Freeze and number every comment]
    B --> C[Triage and revision matrix]
    C --> D{Evidence and action available?}
    D -->|No| E[Open or blocked: request input]
    E --> C
    D -->|Yes| F[Execute revision or justify no change]
    F --> G[Bind changes and evidence to comments]
    G --> H[Draft response letter and editor cover letter]
    H --> I[Check manuscript, figures, tables and supplement]
    I --> J{Closure and author review}
    J -->|Unresolved| C
    J -->|Approved| K[Author-approved resubmission materials]
    classDef final fill:#176442,color:#fff,stroke:#176442
    classDef gate fill:#edf8f2,color:#163e2d,stroke:#17834e
    class C,G,I,J gate
    class K final
```

## Outputs

- Frozen comment inventory and revision matrix
- Evidence-linked change map and unresolved items
- Revised manuscript (clean and marked, as appropriate)
- Point-by-point response letter and editor cover letter
- Revision closure and consistency report

## Getting started

Extract the ZIP for the complete README, Python checker, templates, synthetic example and tests. Open the skill and master prompt with your original manuscript, editor decision, reviewer comments and authorized evidence in Claude Code or Codex. No additional paid API key is required for the local checker.

**Validation:** 15 automated software tests passed. The checker verifies recorded coverage, hashes, exact text anchors, dispositions and change mapping. Human review is required for scientific validity, complete comment intake, visual redlines and final submission approval. No real-manuscript performance benchmark has been conducted.

Inspired by the MIT-licensed community [TenWalk/ieee-skills — ieee-response](https://github.com/TenWalk/ieee-skills/blob/main/ieee-skills-codex/skills/ieee-response/SKILL.md). This independent implementation adds revision closure and consistency checks; it is not an official IEEE product. See [source notes](SOURCE_NOTES.md) and [upstream license](UPSTREAM_LICENSE.txt).
