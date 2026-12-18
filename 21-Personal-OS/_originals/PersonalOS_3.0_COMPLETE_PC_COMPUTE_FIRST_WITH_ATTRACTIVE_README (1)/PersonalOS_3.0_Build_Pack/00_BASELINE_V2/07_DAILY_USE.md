# 7 — Daily use

These workflows describe the intended system; commands are proposed until your implementation agent confirms actual syntax.

## Find anything
Ask: “Find the ZIP I generated last week containing research figures.”
Expected: actual candidates, dates, sizes, project and artifact links, verified path or missing status. Open/export only the selected file.

Ask: “Find papers with external validation, and show the exact passage.”
Expected: lexical/semantic candidates, page and source, distinction between real external validation and a phrase in related work.

Ask: “Which is the approved manuscript?”
Expected: explicit approval evidence and version comparison. If unknown, show likely candidates rather than asserting finality.

## Organize your PC
Ask: “Survey Downloads and Desktop, propose a cleanup, do not move anything.”
Inspect the plan, approve selected operations, keep transaction ID, undo if needed. Keep active repositories and referenced files in place.

## Resume work
Ask: “Where was I on this project?”
Review NOW.md, relevant decisions, blockers, next step and evidence links. At session end verify outputs and update the handoff.

## Prompts and skills
Ask: “Find my best reusable peer-review prompt.” Inspect provenance and versions, then explicitly select a prompt. Never execute an unknown skill automatically.

## Maintenance
Daily: inspect failed indexing and missing files.
Weekly or on demand: review storage/duplicates, backup registry and important sources, check memory freshness.
Periodically: restore test and retrieval benchmark.

## Troubleshooting
- Search misses a file: check approved roots, offline status, extraction error, format and indexing queue; refresh only affected records.
- Wrong version: inspect explicit authority/supersession and hashes.
- Slow search: measure query plan, cold/warm timing, model load, candidate count and resource limits.
- Broken hook: disable only the failing integration after backup; core CLI must work independently.
- Missing file: check other recorded locations, offline drives and backups; never invent a path.
- Permission error: do not elevate automatically; narrow scope or ask the owner.
