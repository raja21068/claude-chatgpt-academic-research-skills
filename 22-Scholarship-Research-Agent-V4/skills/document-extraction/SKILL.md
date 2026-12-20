---
name: document-extraction
description: Extract exact application and visa checklist for international education and scholarship research; use for the relevant student profile, programme, country and intake.
---
# S22 — Document Extraction

## Inputs
Use the relevant redacted student profile, target country/programme/intake, candidate or claim IDs, task objective and available search sources. If a required detail is absent ask only for essential clarification.

## Distinct execution procedure
Extract official applicant-specific documents by stage; record issuer, validity, translation, legalization, file format, deadline and prerequisite tasks. Build dependency DAG with scripts/plan_documents.py. Missing durations are assumptions, not guarantees.
## Deliverable
document records and dated task dependencies; latest start; blockers. For material facts include official source URL, access result, actual intake, scope, date, section and claim ID. Use references/evidence-contract.md.
## Stop / failure condition
Do not prescribe apostille/legalisation universally or pay for documents before confirming applicability. If not publicly confirmed, log unresolved matter and concrete next action, without inventing evidence. Return DONE / NEEDS_CONFIRMATION / BLOCKED.
