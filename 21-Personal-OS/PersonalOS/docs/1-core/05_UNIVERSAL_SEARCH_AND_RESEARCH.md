# PersonalOS 3.0 — Universal Search and Research Intelligence

## 1. Search objective

Search should make approved information discoverable while preserving source identity, permissions, version accuracy and uncertainty.

## 2. Search types

- exact ID and identifier;
- exact filename and path;
- filename substring;
- typo-tolerant filename;
- document phrase and keyword;
- project and date filters;
- conversation and message search;
- archive member search;
- research paper and citation search;
- image/figure search;
- related-item and graph search.

## 3. Retrieval architecture

Recommended progressive retrieval:

1. Parse intent and filters.
2. Apply access permissions and approved-root scope.
3. Resolve exact IDs and identifiers.
4. Search filename/path metadata.
5. Search FTS5 token index using BM25.
6. Search FTS5 trigram index for substring and fuzzy-like cases.
7. Optionally retrieve local semantic candidates.
8. Optionally expand through validated graph relationships.
9. Combine ranked lists, for example with Reciprocal Rank Fusion.
10. Verify source path, version and locator before opening or exporting.
11. Return snippets, match rationale, provenance and uncertainty.

Exact identifier hits must not be demoted by semantic ranking. No-match cases must remain possible; never invent a result.

## 4. Search technologies

| Need | Initial approach |
|---|---|
| Exact ID | SQLite B-tree |
| Exact filename/path | Indexed metadata |
| Token search | SQLite FTS5 BM25 |
| Substring search | FTS5 trigram |
| Typo correction | Trigram plus bounded edit distance |
| Semantic retrieval | Optional local embeddings |
| Vector index | Exact cosine first; HNSW only if benchmarked need exists |
| Combined ranking | RRF or measured alternative |
| Images | OCR, captions and optional local visual embeddings |

Do not require remote embeddings or hosted search APIs. Keep lexical search functional without any model.

## 5. Extraction and indexing

Baseline formats from v2 should be preserved where supported:
- TXT, MD, PDF, DOCX, XLSX, PPTX;
- JSON, CSV and ZIP.

For each format, retain structure-aware locators. Mark encrypted, unsupported, corrupt and scanned formats explicitly. OCR should be optional and resource-limited.

Archive inspection must enforce member count, expanded size, compression ratio, recursion depth and per-member size limits. Reject traversal, absolute paths, symlinks and unsafe member names. Never execute archive contents.

## 6. Research Intelligence

Research functions should use the same registry and search services.

Capabilities:
- research collections;
- paper metadata and section extraction;
- citation relationships;
- evidence matrices;
- methodology comparisons;
- claim-to-source links;
- figure and caption registry;
- reproducibility checklists;
- report generation with source locators.

A proposed research gap is a hypothesis until validated against a sufficiently broad and current literature search.

## 7. Evidence matrix

A research evidence record should identify:
- research question;
- claim;
- source paper and version;
- exact page/section/passage;
- method;
- sample/data context, if extracted;
- result;
- limitation;
- extraction confidence;
- human verification status.

Do not silently fill missing paper details. Mark unavailable fields as unknown.

## 8. Search benchmark

Build a user-approved set of 100–200 representative queries with human-labeled relevant assets and expected versions/locators. Keep a separate tuning set.

Measure:
- Recall@5 and @10;
- Precision@5 and @10;
- MRR;
- version accuracy;
- source-locator accuracy;
- no-match false-positive rate;
- duplicate crowding;
- stale-result rate;
- p50 and p95 latency;
- index coverage;
- throughput;
- RAM and disk use.

Compare filename, BM25, trigram, semantic, hybrid and reranking methods independently. Record cold and warm measurements. Do not claim improvement without a before/after benchmark.
