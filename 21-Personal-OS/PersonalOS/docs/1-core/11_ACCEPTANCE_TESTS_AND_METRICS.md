# PersonalOS 3.0 — Acceptance Tests and Metrics

## 1. Test discipline

Use a dedicated synthetic fixture directory. Never test destructive operations on real user files.

Every test records:
- date;
- command;
- environment;
- exit status;
- expected result;
- observed result;
- status: PASS, FAIL, NOT RUN or BLOCKED.

Documentation, mocked tests and live integration tests must be distinguished.

## 2. Release gates

| Gate | Required checks |
|---|---|
| G0 Scope | Approved roots, exclusions, no cloud hydration, no outside writes |
| G1 Discovery | New, changed, moved, missing, offline and identical files |
| G2 Extraction | PDF page, DOCX paragraph, spreadsheet range, archive member, corrupt/encrypted status |
| G3 Search | Exact filename, typo, phrase, technical term, date, project, source locator and no-match |
| G4 Memory | Correct project, conflict, supersession, provenance, missing attachment |
| G5 File operations | Dry-run no mutation, stale plan rejected, collision rejected, interruption, safe undo |
| G6 Security | ZIP traversal, symlink escape, untrusted document instructions, secret exclusion, permission filtering |
| G7 Recovery | SQLite backup, clean restore, checksum comparison, index rebuild |
| G8 Optional models | Semantic/visual gains measured, lexical fallback, model revision consistency |
| G9 Agent | Compact context, source verification, hook timeout, no Stop loop, permission boundary |
| G10 Workflow | Resume after interruption, bounded retries, idempotency, approval enforcement |
| G11 Research | Claim-to-source traceability, citation validity, unknowns preserved |
| G12 Release | Documentation, migration, rollback and known limitations |

## 3. Retrieval benchmark

Build a user-approved set of 100–200 representative queries with human-labeled relevant IDs and expected versions/source locators. Include:
- exact and fuzzy filenames;
- ZIP contents;
- project decisions;
- research methods;
- figures;
- conversation links;
- related assets;
- no-match cases.

Keep a separate tuning set.

Measure:
- Recall@5/10;
- Precision@5/10;
- MRR;
- version accuracy;
- source locator accuracy;
- no-match false-positive rate;
- duplicate crowding;
- stale-result rate;
- p50/p95 latency;
- index coverage;
- throughput;
- RAM and disk use.

Measure cold and warm queries separately. Compare BM25, trigram, exact vectors, hybrid retrieval and reranking independently.

## 4. Illustrative performance targets

Targets must be reviewed after baseline measurement on the actual Windows machine.

- Warm filename search p95 under 200 ms.
- Warm lexical search p95 under 500 ms.
- Warm hybrid search p95 under 2 seconds.
- 100% exact-ID correctness on synthetic fixtures.
- Zero unauthorized mutations in tested scenarios.
- Zero permission leaks in tested scenarios.

These are goals, not measured results or guarantees.

## 5. Memory quality tests

- Verified fact remains distinguishable from inference.
- User-stated information is not mislabeled as independently verified.
- Conflicting decisions remain visible.
- Superseded decisions retain history.
- Missing sources are marked.
- Stale memories are flagged according to policy.
- Retrieval returns source locators.
- Unauthorized memory is excluded from context.

## 6. Workflow tests

- Interrupted workflow resumes.
- Retry does not duplicate a consequential action.
- Approval is checked against the exact action.
- Invalid inputs are rejected.
- Agent output is not automatically treated as verified.
- Artifact lineage records input versions.
- Failure is visible and recoverable.

## 7. Recovery and security tests

- ZIP traversal is rejected.
- Symlink escape is rejected.
- Untrusted document instructions cannot grant permissions.
- Secret files are excluded.
- Search permission filtering is enforced.
- Backup restores into a separate directory.
- Undo does not overwrite newly created data.
- Interrupted operations are reported.
- Indexes can be rebuilt from authoritative sources.

## 8. Release policy

Release only when mandatory tests pass. Document optional failures, known limitations, untested integrations and measured results. Never invent benchmark scores.
