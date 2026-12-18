# PersonalOS 3.0 — Context Intelligence Engine Acceptance Tests

## Synthetic fixture
Create two similarly named projects, current/superseded decisions, verified facts and hypotheses, multiple document versions, a paper with page locators, a restricted folder, a missing file, duplicate content at different paths and a project without a NOW page.

## Project resolution
- Explicit project ID resolves correctly.
- Unique hint resolves correctly.
- Ambiguous hint requests clarification or presents candidates.
- Current directory alone does not override explicit selection.
- No match is reported honestly.

## Permission isolation
- Restricted assets never appear in candidates.
- Restricted snippets never enter context.
- Restricted graph nodes cannot be reached through allowed nodes.
- Remote transfer excludes non-approved sources.
- Logs do not reveal restricted content.

## Provenance
- Every selected excerpt has asset ID.
- Version and locator are present when available.
- Missing locator is explicit.
- AI summary identifies supporting sources.
- Package records retrieval configuration.

## Conflict and freshness
- Current and superseded decisions are distinguished.
- Unresolved conflicts remain visible.
- Inference is not labeled verified.
- Stale project state is flagged.
- Newer timestamps do not automatically outrank authoritative evidence.

## Budget and ranking
- Explicitly selected source is included unless prohibited.
- Context respects source-count and token budgets within estimator tolerance.
- Direct evidence ranks ahead of weak distant graph associations.
- Duplicate chunks do not crowd out diverse evidence.
- Omitted important sources are reported where possible.

## Operating modes
- Local Core makes no remote request.
- Strict Offline makes no remote request.
- Hybrid records provider and authorized data scope.
- Model unavailability falls back to deterministic retrieval.

## Reproducibility
Given the same source versions, permissions, configuration and engine version, the system can explain and substantially reproduce the package. Model nondeterminism is recorded.

## Release gate
All permission, provenance, conflict and offline-mode tests must pass. Ranking quality must be measured on labeled task-context queries.
