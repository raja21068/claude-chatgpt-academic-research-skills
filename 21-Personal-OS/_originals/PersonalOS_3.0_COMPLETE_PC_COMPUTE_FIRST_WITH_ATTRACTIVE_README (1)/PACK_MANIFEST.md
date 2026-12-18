# Pack Manifest


## Upgrade contents

Nine detailed specifications have been added: Context Intelligence, memory algorithms, graph algorithms, workflow execution, dashboard screens, performance/observability, a conceptual context SQL schema, context acceptance tests and an implementation prompt. These are design documents, not implemented software. The SQL draft must not be executed without repository-specific review and an approved migration.


## External research upgrade

Added research synthesis, final integration decisions/build order, and a one-pass master build prompt. Research findings are attributed to source URLs in `22_EXTERNAL_RESEARCH_FINDINGS.md`. Third-party repositories are references for inspection only; no code was copied into this pack.


## Software and token-efficiency upgrade

Added a prioritized Windows software stack and a Claude context/token-efficiency playbook. Updated the master build prompt to audit existing tools and measure context usage before recommending installations. No software is installed by this package.


## Skills library upgrade

Added a catalog, router, audit framework, authoring template and 23 portable skill definitions while preserving the original 11 baseline skills. Skill files are instruction templates, not proof that the underlying commands or integrations exist. Install only after Phase 0 audit and approval.


## PC-compute-first upgrade

Added:
- `31_LOCAL_PC_COMPUTE_FIRST_ARCHITECTURE.md` — local CPU/RAM/SSD/GPU workload allocation, adaptive resource profiles, resumable local jobs and compact Claude escalation.
- `32_PC_HARDWARE_AUDIT_AND_BENCHMARK.md` — Windows hardware discovery, benchmark suite and hardware-based installation decisions.

Updated the software stack, token-efficiency playbook and one-pass master build prompt to audit actual hardware and prefer local deterministic processing before Claude context. GPU and local LLM use remain optional, benchmark-driven and approval-gated.
