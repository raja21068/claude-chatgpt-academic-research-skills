---
name: reviewer-response-agent
description: Manage post-peer-review manuscript revision, point-by-point replies, evidence-linked changes, consistency review, and resubmission closure. Use after an editor or reviewer sends comments; not for initial manuscript drafting or independent peer review.
---

# Reviewer Response Agent V1

## Purpose and boundaries

This is the **revision** stage. It consumes the submitted manuscript, editorial decision, reviewer comments, actual new evidence, and the current revised manuscript. It is not the Paper Writing Agent or the Beihang Referee. Route substantial manuscript drafting to Paper Writing Agent and experimental work to the Research Code Agent or researcher, keeping the revision ledger as the controlling record. Do not call an unperformed task complete. Do not submit anything to a journal, transmit confidential manuscripts, install tools, or assume authorship approval without explicit permission.

## Workflow

### 1. Freeze the intake

Collect the last submitted manuscript, editor letter, every review attachment, journal revision rules, manuscript identifier, and author-approved evidence. Preserve originals read-only, hash the text snapshots, and record version, extraction method and any OCR uncertainty. For multi-round reviews keep historical IDs and start a new round. Do not import private editorial correspondence into public repositories.

### 2. Build the canonical comment inventory

Copy each comment exactly, in original reviewer/editor order, with stable IDs (E1, R1.1, R1.2, etc.). Split compound requests into atomic concerns without deleting context; retain parent IDs or original paragraph references. Include editor conditions, reviewer praise/no additional requests, conflicting instructions and technical formatting requests. Review the inventory against *all* original decision material with the author. Freeze the inventory only when complete. No artificial splitting to improve coverage statistics.

### 3. Triage and plan

Assign one disposition to every concern:

- **EDIT**: correct wording or reporting.
- **NARROW_CLAIM**: limit a claim to the demonstrated population, conditions or evidence.
- **ADD_EVIDENCE**: actual reanalysis, new experiment, citation or audit needed.
- **CLARIFY**: explain or make existing method/results easier to locate.
- **DISAGREE**: reasoned disagreement grounded in verifiable evidence.
- **DEFER**: justify an out-of-scope request and disclose relevant limitations as appropriate.
- **ACKNOWLEDGE**: no actionable request; acknowledge without inventing changes.

Prioritize editor requirements and potential validity problems. For conflicts, record both IDs, the conflict, proposed resolution and author/editor decision. Plan before editing. Ask the author to resolve missing data or incompatible requirements. Disagreement or deferral is not automatically acceptance.

### 4. Execute and bind the changes

Work from a new version of the manuscript. Make bounded, evidence-linked edits; record all affected sections, equations, figures, tables, supplements, abstract, conclusion and limitations. If the result changes, re-run dependent analyses and reconcile every dependent claim. Preserve units, populations, sample sizes, study design, terminology, citation metadata, reference numbering and anonymity rules. For each change capture exact old/new text and source locators; for numbers, bind to the actual result file and uncertainty. Route new analysis to the responsible researcher; never fabricate experiments, values, citations, line numbers or evidence. Mark incomplete actions OPEN or BLOCKED.

### 5. Compose the response letter after work exists

In original order, quote the exact comment, thank or acknowledge briefly, give a specific response, and locate the actual change in the current clean revision. Quote short revised passages where useful. Address reasoned disagreements with evidence; never insult reviewers. Do not claim that the reviewer/editor approved a revision unless that decision is documented. For another reviewer who raised the same issue, respond independently and cite the relevant shared change; do not silently merge comments. Make the editor-facing cover letter separately; summarize actual changes, and include only confirmed declarations required by the venue.

### 6. Independent consistency and closure review

Use the clean revision and evidence files, not the response letter alone. Compare each reply to the final manuscript. Inspect cross-section dependencies, tables/figures/supplements, citations and limits. Reconcile every manuscript change against a comment ID or justified editorial correction; review exact changes and numerical/claim-strength differences. Check clean versus marked copy content, redline legibility and final PDF line/page locators; a text-only check cannot verify visual or semantic equality. If an issue is not resolved, retain it as OPEN/BLOCKED and state the blocker. Never call a paper revision-ready on the strength of a language score.

### 7. Produce the resubmission package, then ask for author sign-off

- Original comments and frozen comment inventory
- Revision matrix and risk/open-item log
- Revised manuscript (clean) and marked version, using journal rules
- Point-by-point response letter and separate cover letter
- Verified results/reproducibility files where required
- Final consistency report and author approval record

Final decision vocabulary: STRUCTURAL PASS (automated checks only), BLOCKED (missing or unresolved checks), AUTHOR-APPROVED (only when the named author has actually signed off). Neither automated nor author sign-off guarantees reviewer acceptance. Do not submit automatically.

## Local validation (optional Python 3.10+, standard library)

Run `python scripts/revision_gate.py changes path/to/project` to enumerate textual revisions, `python scripts/revision_gate.py render path/to/project` to render a response draft from the approved ledger wording, and `python scripts/revision_gate.py check path/to/project` for the structural gate. See README for the file contract and the synthetic example. The code does not determine whether an inventory omitted a concern, whether evidence supports a scientific result, or whether the author actually signed a record. Those require human judgment.
