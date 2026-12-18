# PersonalOS 3.0 — Memory Intelligence and Knowledge Graph

## 1. Memory categories

Support these categories:

- durable preference;
- project state;
- decision;
- lesson;
- reusable knowledge;
- episodic event;
- evidence record;
- temporary working state.

Temporary working state is not durable memory by default.

## 2. Memory record fields

A consequential memory should include:

- stable memory ID;
- memory type;
- concise claim or content;
- project association, if applicable;
- source ID and exact locator;
- creation time;
- verification time;
- evidence class;
- confidence/status;
- validity or review policy;
- conflict links;
- supersession links;
- retention policy;
- provenance of any AI-generated summary.

Suggested evidence classes:
- `verified`: checked against a reliable source or test;
- `user_stated`: explicitly supplied by the user, not independently verified;
- `inference`: derived interpretation;
- `hypothesis`: proposed explanation requiring validation.

Never promote an inference to verified merely because it is repeated.

## 3. Memory lifecycle

```text
Capture candidate
      |
Check permission and source
      |
Deduplicate and validate
      |
Check conflicts and freshness
      |
Approve or request review
      |
Publish canonical record
      |
Index and link
      |
Retrieve when relevant
      |
Review, supersede or retire
```

A candidate-memory inbox should separate proposed memories from published durable records.

## 4. Conflict and freshness

When a new record conflicts with an existing one:
- preserve both source records;
- identify the conflict;
- compare dates and authority;
- ask for review when authority is unclear;
- mark an older record superseded only when justified;
- preserve the decision history.

Do not silently overwrite old decisions.

## 5. Project context

Retain the existing project model:
- `NOW.md`;
- decisions;
- session log;
- lessons;
- project map;
- generated index.

At session start, retrieve compact project state and a few relevant decisions or lessons. Fetch additional information on demand. Keep context budgets adjustable and measure actual task usefulness as well as token use.

At session end:
- inspect changed project files;
- verify claims;
- propose NOW and log updates;
- record unresolved issues;
- capture lessons only when they are reusable;
- do not claim completion without evidence.

## 6. Knowledge graph

Use typed relationships stored in SQLite initially.

Suggested node types:
- project;
- asset;
- version;
- chunk;
- memory;
- decision;
- lesson;
- paper;
- claim;
- method;
- task;
- artifact;
- conversation.

Suggested edges:
- `belongs_to`;
- `references`;
- `supports`;
- `contradicts`;
- `derived_from`;
- `supersedes`;
- `similar_to`;
- `depends_on`;
- `produced_by`;
- `discussed_in`.

Each relationship should record provenance, creation method and confidence. AI-extracted edges remain proposed until validated under a defined policy.

## 7. Explainable graph queries

Support questions such as:
- Which projects use this method?
- Which decisions cite this paper?
- What evidence supports this claim?
- Which artifacts were derived from this dataset?
- Which other projects may benefit from this discovery?

Return relationship paths and source references. Do not present inferred links as established facts.

## 8. Privacy and deletion semantics

Memory correction or retirement must consider:
- canonical record;
- FTS index;
- embeddings;
- graph edges;
- caches;
- exports;
- backups and retention.

Provide a documented user-controlled process for correcting or retiring a memory. Do not claim that removing a visible record automatically removes all derived copies.
