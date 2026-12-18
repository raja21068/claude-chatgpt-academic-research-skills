---
name: personalos-knowledge-graph
description: "Explore, validate and maintain relationships among projects, documents, decisions, people and research; use when asked to connect knowledge or explain how items relate."
---

# PersonalOS Knowledge Graph

## Procedure
1. Search canonical entities and existing relationships.
2. Enforce permissions at every node and edge.
3. Prefer explicit links, citations and deterministic metadata.
4. Treat AI-extracted relationships as proposed until validated.
5. Traverse with bounded depth, allowed edge types and cycle detection.
6. Return the path and provenance for each meaningful connection.
7. Identify orphaned, stale or conflicting relationships without deleting them.

## Output
Related entities; relationship path; source evidence; confidence/status; suggested validation.

## Boundaries
Do not invent edges, expose restricted intermediate nodes, or introduce a graph database without benchmark evidence.
