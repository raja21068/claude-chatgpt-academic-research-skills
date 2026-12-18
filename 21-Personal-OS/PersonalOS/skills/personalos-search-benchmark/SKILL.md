---
name: personalos-search-benchmark
description: "Measure retrieval quality and latency against a labeled search test set; use before changing indexing, ranking, embeddings or search infrastructure."
---

# PersonalOS Search Benchmark

## Procedure
1. Locate the existing benchmark dataset and record its version.
2. Run baseline lexical and available hybrid retrieval.
3. Measure Recall@k, Precision@k, MRR or nDCG where labels support them.
4. Measure p50/p95 latency, index size and resource use.
5. Segment results by exact IDs, filenames, concepts, project and document type.
6. Compare proposed changes against the same corpus and environment.
7. Report regressions and recommend changes only when gains are demonstrated.

## Output
Dataset/version; environment; metrics; segment results; regressions; recommendation.

## Boundaries
Do not fabricate benchmark labels or claim improvement from incomparable runs.
