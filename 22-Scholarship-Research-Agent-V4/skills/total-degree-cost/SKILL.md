---
name: total-degree-cost
description: Calculate annual and degree funding scenarios for international education and scholarship research; use for the relevant student profile, programme, country and intake.
---
# S18 — Total Degree Cost

## Inputs
Use the relevant redacted student profile, target country/programme/intake, candidate or claim IDs, task objective and available search sources. If a required detail is absent ask only for essential clarification.

## Distinct execution procedure
Create dated charges by fee category and all years; apply documented/hypothetical waivers only to allowed category and fixed grants only once. Run no funding, first-year-only, renewal/loss and delayed-payment scenarios using scripts/calculate_costs.py or manual table.
## Deliverable
scenario totals; assumptions; linked charge and benefit IDs; fee categories; funding gaps. For material facts include official source URL, access result, actual intake, scope, date, section and claim ID. Use references/evidence-contract.md.
## Stop / failure condition
Missing amount is unknown, never zero; no unapproved stacking or unsupported renewal. If not publicly confirmed, log unresolved matter and concrete next action, without inventing evidence. Return DONE / NEEDS_CONFIRMATION / BLOCKED.
