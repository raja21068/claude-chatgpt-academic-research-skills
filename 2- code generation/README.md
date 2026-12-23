# Research Code Agent V6 — Evidence-Verified Experimental Research

[Download V6 ZIP](Research-Code-Agent-V6.zip) · [Master prompt](MASTER_PROMPT_V6.md) · [Previous V5 ZIP](research-code-agent-v5.zip)

V6 transforms an approved Idea Discovery blueprint, paper method or reviewer-requested experiment into reproducible code and checked evidence. It preserves V5 readiness, repository contracts, experiment planning, queue and evaluation scaffolds, then adds the following safeguards:

- **Data integrity:** declared sample, group, site, time and duplicate-fingerprint isolation; bounded CSV/TSV manifest audit.
- **Experimental design:** claim-linked ablations, matched baseline settings, resource budget and prespecified criteria.
- **Evidence verification:** frozen inputs and protocol, hashed actual artifacts, rerun tolerances and independent review checks. Failed or provisional evidence cannot become final scientific claims.
- **Statistics:** paired descriptive effect summary and optional exploratory bootstrap; scientifically appropriate inference remains a domain decision.
- **Revision handoff:** link additional experiments to reviewer comment IDs without duplicating the Reviewer Response Agent.

## Workflow

<p align="center">
  <img src="research-code-v6-workflow.png" alt="Research Code Agent V6: readiness, data integrity, ablations, frozen experiment plan, execution, independent evidence gate and release or repair" width="650">
</p>

The ZIP includes the editable Mermaid and Graphviz diagrams, full SKILL.md, original workflow, templates, validators, scaffolds and tests. Use the included master prompt with your authorized project files in Claude Code or Codex. Local V6 checks require Python 3.10+ and no additional paid API key.

## Validation and scope

**42 automated tests passed** (8 original V5 and 34 V6), including synthetic leakage, stale evidence, mismatched ablations and failed review scenarios. The validators cannot establish scientific validity or prove actual execution and independent review; human judgment and author approval are mandatory. No real-project performance benchmark has been conducted. See [test results](V6_TEST_RESULTS.txt) and [source notes](V6_SOURCE_NOTES.md).
