# Scholarship Research Agent V4 — Evidence-Driven Edition
## Beginner (one prompt)
Open MASTER_PROMPT.md, paste into ordinary ChatGPT or Claude, and describe your situation. The prompt is self-contained; uploading everything is optional. Enable web search if available. Only share redacted information.
## Advanced
Extract folder and ask your coding assistant to read AGENTS.md and MASTER_PROMPT.md. Select skills and country files by registry; use scripts for structural checks, arithmetic and reverse timeline. Review with REFEREE_PROMPT.md in a fresh chat using redacted profile/raw sources. No native skill/agent registration or paid API assumed.
## New in V4
30 distinct skill procedures, country-specific question probes, funding taxonomy, temporal conflict audit, coverage ledger, strict structural evidence validator, dated cash flow with explicit direct/cash/in-kind amounts, document dependency scheduler and prospective benchmark fixtures. Preserve V2/V3 only as historical design references, not active instructions.
## Command-line utilities
python scripts/validate_package.py
python scripts/validate_evidence.py examples/evidence
python scripts/validate_coverage.py examples/coverage.csv
python scripts/calculate_costs.py examples/cost_input.json
python scripts/plan_documents.py examples/document_plan.json
python -m unittest discover -s tests -v
All example inputs are synthetic. Structural checks do not authenticate sources; cash flow uses one currency or explicit dated foreign-exchange rates, not live quotes. Dates/amounts must be supplied and independently checked. The source files are research leads, not a live scholarship database. No live ChatGPT/Claude comparative benchmark or native deployment has been validated.
