# 3 — Architecture and search engineering

## One authoritative registry; derived indexes
Use SQLite for metadata, durable IDs, project links, artifact metadata and typed relationships. The actual files are authoritative for their contents; explicit decisions determine approval status. Existing Markdown memory may remain authoritative with an index as a derived view. Do not create two independently writable copies of the same record.

Separate a logical asset ID, a file location ID and a content version ID. Identical bytes may occur at multiple paths; they are duplicate candidates, not necessarily the same logical asset. Record volume identity/file identity when available and SHA-256 content fingerprints. Detect moves conservatively; ambiguous matches need review.

Suggested tables: assets, locations, versions, chunks, projects, memories, conversations, messages, artifacts, relations, prompts, skills, jobs, operations, index_generations. Use foreign keys, migrations, transaction boundaries, unique constraints and composite indexes based on real query plans. Store extraction/model versions.

## Discovery and indexing
Initial scan of approved roots -> cheap stat fingerprint -> streaming hash for new/changed files -> extraction -> structure-aware chunks -> FTS5 transaction -> optional vector jobs. Never treat size/mtime alone as cryptographic identity. Use periodic hash reconciliation for critical files. Detect changes during reading and retry.

On Windows, optionally integrate Everything for filename search or use NTFS USN Journal if feasible with appropriate permissions. Otherwise use directory enumeration plus watcher and scheduled reconciliation. Watchers can lose events; reconcile on restart. Do not follow junctions or symlinks across scope. Mark offline and missing records, do not silently erase their history.

Index metadata first so filenames become searchable before expensive content extraction. Queue large PDFs, OCR and embeddings separately. Use resource budgets, cancellation, retries and visible partial-coverage status.

## Search algorithms
| Task | Algorithm |
|---|---|
| Exact filename/path/ID | B-tree, normalized name, exact match |
| Prefix/substring | FTS5 trigram, bounded fallback for short terms |
| Typo tolerance | Trigram candidate generation + edit distance |
| Document relevance | token-based FTS5 BM25 |
| Semantic similarity | local embeddings + exact cosine baseline |
| Large vector collections | HNSW, only after scale testing |
| Merge ranked channels | Reciprocal Rank Fusion |
| Optional final ranking | local cross-encoder on small candidate set |
| Byte duplicates | size grouping then SHA-256 |
| Near-duplicates | MinHash/LSH, SimHash, perceptual hash for images |
| Image search | caption BM25 + OCR + optional CLIP |
| Relationships | indexed SQL joins and bounded traversal |

FTS5 BM25 sorts ascending (lower is better). Trigram and token indexes address different search tasks; preserve both if evaluation supports them. Use parameterized SQL and escape FTS query syntax. Treat metadata filters as constraints rather than fake ranked lists.

RRF = sum over retrieval channels of 1/(k + rank). Use one-based ranks and a configurable starting k=60; absent candidates contribute zero. Tune on development queries, not the held-out test set. Exact path/ID resolution bypasses fusion. Apply project/type/date/access restrictions before candidate generation where supported; never leak excluded results. If an ANN index cannot filter safely, use authorized partitions or exact search for the permitted subset.

## Query pipeline
1. Parse intent, constraints and date references; preserve original query.
2. Search exact names, aliases, paths, dates and IDs.
3. Search content and metadata; expand synonyms only when helpful.
4. Run optional semantic/visual retrieval in relevant modes.
5. Fuse results, group duplicate content without losing path information.
6. Traverse explicitly stored relations if requested; bound depth.
7. Resolve availability and authoritative version, preserve uncertainty.
8. Return source-linked snippets and previews; expand on demand.

Example: “Where is the final ZIP with figures from papers?” Search artifact and conversation records, archive names and member manifests, project aliases, dates and explicit approval records. If no verified final exists, present candidates and why; do not guess. Return actual path, existence, size, version and member count if inspected.

## Document parsing
Use source-native locators: PDF page/coordinates, DOCX heading/paragraph/table, spreadsheet sheet/range, code function/line, ZIP member path, conversation message ID. Prefer structural chunks with bounded length; keep parent context. Index caption and figure metadata separately. Do not infer numerical results from images or treat OCR as exact. Record extraction failures and coverage.

## Performance and caching
Cache extraction by content hash + parser revision. Cache embeddings by chunk hash + model revision. Avoid loading all content into agent context. Maintain FTS and vector index generations and reconcile stale IDs. SQLite WAL may help concurrent local readers; test on local disk, not network shares. Use atomic index builds and explicit generation switching. Profile on actual hardware.

## Public command contract (proposed, not installed)
`pmem find QUERY --type TYPE --project SLUG --limit N --json`
`pmem open ID` / `pmem inspect ID` / `pmem related ID`
`pmem index status` / `pmem index refresh` / `pmem index retry`
`pmem versions ID` / `pmem context QUERY --budget TOKENS`
`pmem organize plan ROOT` / `pmem organize apply PLAN` / `pmem undo ID`

Document actual syntax after implementation and keep legacy commands compatible where possible. API/CLI returns structured errors, coverage, search duration, result IDs and locators. Preview/open are read-only; mutations require explicit authorization.
