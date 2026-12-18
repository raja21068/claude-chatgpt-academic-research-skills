---
name: personalos-system-audit
description: "Audit PersonalOS architecture, repository, configuration and operational health without modifying user data; use for Phase 0, release readiness or system diagnosis."
---

# PersonalOS System Audit

## Procedure
1. Confirm repository root and Git working-tree state.
2. Inventory architecture, CLI, database, hooks, skills, policies, tests and docs.
3. Inspect installed tool versions and approved roots.
4. Run safe read-only diagnostics and existing tests.
5. Map implemented, partial, missing, failing and unverified capabilities.
6. Identify duplication, security gaps, performance bottlenecks and migration risks.
7. Produce one prioritized plan with dependencies and evidence.

## Output
Environment; feature matrix; test evidence; risks; missing capabilities; prioritized plan.

## Boundaries
Audit is read-only. Do not install packages, alter hooks, scan unapproved roots, migrate data or clean files.
