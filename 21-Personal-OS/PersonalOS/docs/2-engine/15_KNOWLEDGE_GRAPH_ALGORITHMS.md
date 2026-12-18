# PersonalOS 3.0 — Knowledge Graph Algorithms

## Initial implementation
Use SQLite node and typed-edge tables initially. Do not add a graph database until measured scale or query requirements justify it.

## Edge provenance
Each relationship records subject, predicate, object, source asset/version/locator, extraction method, evidence/confidence, timestamp and validation status. AI-extracted edges begin as `proposed`.

## Relationship sources
Prefer deterministic sources first:
- explicit user links;
- project metadata;
- citations;
- document hyperlinks;
- artifact lineage;
- validated naming conventions.

AI extraction must preserve source passages and remain reviewable.

## Traversal
Support maximum depth, allowed edge/node types, permission checks at every hop, result cap and cycle detection. A graph path must never expose a restricted node.

## Explainability
Return the path of nodes and edges with source references. Label inferred or proposed links.

## Ranking
Consider direct versus multi-hop distance, edge type, provenance quality, project overlap, relevant recency, explicit links and duplicate penalty. Tune using labeled related-item queries.

## Maintenance
Detect orphaned nodes, reconcile missing locations, preserve historical edges across versions, mark stale relationships, rebuild derived indexes from canonical data and version migrations.

## Acceptance tests
- Direct links return provenance.
- Multi-hop paths respect depth limits.
- Cycles terminate.
- Restricted intermediate nodes do not leak.
- Superseded decisions remain historically discoverable.
- Proposed edges are labeled.
- Missing sources are identified.
