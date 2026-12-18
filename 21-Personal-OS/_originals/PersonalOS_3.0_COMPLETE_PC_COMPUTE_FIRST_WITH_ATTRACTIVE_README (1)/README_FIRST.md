# PersonalOS 3.0 Build Pack


## Context Intelligence upgrade

The upgraded pack adds:
- `13_CONTEXT_INTELLIGENCE_ENGINE.md`
- `14_MEMORY_RETRIEVAL_AND_CONFLICT_ALGORITHMS.md`
- `15_KNOWLEDGE_GRAPH_ALGORITHMS.md`
- `16_WORKFLOW_EXECUTION_ENGINE_SPEC.md`
- `17_DASHBOARD_PRODUCT_AND_SCREEN_SPEC.md`
- `18_PERFORMANCE_OBSERVABILITY_AND_RESOURCE_BUDGETS.md`
- `19_CONTEXT_ENGINE_SQL_SCHEMA_DRAFT.md`
- `20_CONTEXT_ENGINE_ACCEPTANCE_TESTS.md`
- `21_CONTEXT_ENGINE_IMPLEMENTATION_PROMPT.md`

Recommended sequence: Phase 0 audit -> approved foundation -> search/memory/graph -> Context Intelligence Engine -> research/workflows -> dashboard/proactive features. The SQL schema is conceptual and must not be executed without repository-specific review and an approved migration.


## External research and one-pass build

This package now includes research on Personal AI OS / Claude Code patterns and a consolidated build sequence:

- `22_EXTERNAL_RESEARCH_FINDINGS.md` — source-by-source synthesis of the two supplied articles, Claude Code guidance, and related open-source examples.
- `23_FINAL_INTEGRATION_DECISIONS_AND_BUILD_ORDER.md` — reconciles the research with the existing PersonalOS design and defines the canonical source-of-truth map.
- `24_ONE_PASS_MASTER_BUILD_PROMPT.md` — one comprehensive prompt to run the coordinated implementation program without repeated redesign. It retains safety and approval gates.


## Windows software and token-efficiency upgrade

Added:
- `25_WINDOWS_SOFTWARE_STACK_FOR_CLAUDE.md` — prioritized Windows installation stack (essential, recommended, optional), verification commands and install approval rules.
- `26_CLAUDE_TOKEN_AND_CONTEXT_EFFICIENCY_PLAYBOOK.md` — concrete practices to reduce irrelevant context, oversized outputs and repeated reads.
- Updated `24_ONE_PASS_MASTER_BUILD_PROMPT.md` so Stage 1 audits installed tools and measures context/token baselines before recommending installations.


## Skills library upgrade

This package includes a portable PersonalOS skill library under `PersonalOS_3.0_Build_Pack/skills/`, plus:
- `27_SKILL_MASTER_CATALOG.md`
- `28_SKILL_ROUTER_AND_ORCHESTRATION.md`
- `29_SKILL_AUDIT_AND_QUALITY_FRAMEWORK.md`
- `30_SKILL_AUTHORING_TEMPLATE.md`

The original 11 baseline skill definitions are preserved. 26 additional skill definitions are included. These are instruction templates; their underlying commands and integrations must be audited before activation. Do not bulk-install or overwrite existing skills.


## PC-compute-first upgrade

Added:
- `31_LOCAL_PC_COMPUTE_FIRST_ARCHITECTURE.md` — local CPU/RAM/SSD/GPU workload allocation, adaptive resource profiles, resumable local jobs and compact Claude escalation.
- `32_PC_HARDWARE_AUDIT_AND_BENCHMARK.md` — Windows hardware discovery, benchmark suite and hardware-based installation decisions.

Updated the software stack, token-efficiency playbook and one-pass master build prompt to audit actual hardware and prefer local deterministic processing before Claude context. GPU and local LLM use remain optional, benchmark-driven and approval-gated.
