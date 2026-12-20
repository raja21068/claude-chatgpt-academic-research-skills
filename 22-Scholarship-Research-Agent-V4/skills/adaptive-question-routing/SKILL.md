---
name: adaptive-question-routing
description: Discover missing follow-up questions for international education and scholarship research; use for the relevant student profile, programme, country and intake.
---
# S03 — Adaptive Question Routing

## Inputs
Use the relevant redacted student profile, target country/programme/intake, candidate or claim IDs, task objective and available search sources. If a required detail is absent ask only for essential clarification.

## Distinct execution procedure
Compare claims against decisions. For each unresolved issue, formulate a query and authority, assign owner skill, priority and dependencies. Mark already answered questions closed.
## Deliverable
question queue with impact, owner, evidence target and resolution state. For material facts include official source URL, access result, actual intake, scope, date, section and claim ID. Use references/evidence-contract.md.
## Stop / failure condition
Do not assume the student knows the correct terminology. If not publicly confirmed, log unresolved matter and concrete next action, without inventing evidence. Return DONE / NEEDS_CONFIRMATION / BLOCKED.
