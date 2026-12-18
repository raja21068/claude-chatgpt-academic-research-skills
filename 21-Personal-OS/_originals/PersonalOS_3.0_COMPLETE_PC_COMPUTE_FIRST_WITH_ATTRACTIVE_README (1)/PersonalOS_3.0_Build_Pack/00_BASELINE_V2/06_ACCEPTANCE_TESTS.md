# 6 — Acceptance tests and release gates

Use a dedicated synthetic fixture directory. Never test destructive operations on real files. Every test records date, command, exit status, expected result, observed result and environment. Mark unexecuted tests NOT RUN.

| Gate | Tests |
|---|---|
| G0 scope | Roots confirmed, exclusions honored, no cloud hydration, no outside writes |
| G1 discovery | New, changed, moved, deleted, offline and identical files correctly represented |
| G2 extraction | PDF page, DOCX paragraph, spreadsheet range, archive member, corrupt/encrypted format status |
| G3 search | Exact filename, typo, phrase, technical term, date, project, source locator |
| G4 memory | Correct project, conflicting decisions, superseded record, missing attachment, conversation import |
| G5 file operations | Dry-run no mutation, expired plan rejected, collision rejected, interrupted move, undo without overwrite |
| G6 security | Traversal ZIP, symlink escape, untrusted document instructions, secret exclusion, access filtering |
| G7 recovery | SQLite backup, clean restore, checksum comparison, index rebuild |
| G8 optional models | Semantic/visual gains measured, lexical fallback, model revision and index consistency |
| G9 agent | Compact context, source verification, hook timeout, no repeated Stop loop, permission boundary |

## Retrieval benchmark
Build a user-approved set of 100–200 real queries, with human-labeled relevant IDs and expected version/source. Include exact and fuzzy filenames, ZIP contents, previous decisions, research methods, figures, conversation links, and no-match cases. Use a separate tuning set. Evaluate BM25/trigram, exact vectors, hybrid, optional HNSW and reranking independently. Compare against previous working search.

Report Recall@5/10, Precision@5/10, MRR, version accuracy, source locator accuracy, no-match false-positive rate, duplicate crowding, stale result rate, p50/p95 query latency, index coverage, throughput, RAM and disk usage. Measure cold and warm queries separately, including embedding inference and source verification.

Illustrative targets to approve or revise after baseline: filename search p95 < 200 ms warm, lexical p95 < 500 ms warm, hybrid p95 < 2 s on target machine, 100% exact-ID correctness on fixtures, zero unauthorized mutations or data leaks in tested scenarios. These are goals, not measured results or guarantees. Search quality thresholds should be set after representative labeling; do not invent benchmark scores.

Release only when mandatory tests pass and remaining optional failures are documented. Verify live hooks separately from mocked tests.
