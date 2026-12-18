# PersonalOS 3.0 — Context Engine SQL Schema Draft

## Status
Conceptual draft only. Reconcile with the actual database before any migration. Do not execute this as a migration.

```sql
CREATE TABLE context_packages (
    context_package_id TEXT PRIMARY KEY,
    request_text TEXT NOT NULL,
    normalized_task TEXT,
    project_id TEXT,
    mode TEXT NOT NULL,
    principal_id TEXT,
    budget_tokens INTEGER,
    created_at TEXT NOT NULL,
    status TEXT NOT NULL,
    config_version TEXT NOT NULL
);

CREATE TABLE context_package_items (
    context_package_id TEXT NOT NULL,
    ordinal INTEGER NOT NULL,
    item_type TEXT NOT NULL,
    item_id TEXT NOT NULL,
    version_id TEXT,
    source_locator TEXT,
    evidence_class TEXT,
    freshness_status TEXT,
    relevance_score REAL,
    selection_reason TEXT,
    estimated_tokens INTEGER,
    PRIMARY KEY (context_package_id, ordinal),
    FOREIGN KEY (context_package_id)
      REFERENCES context_packages(context_package_id)
);

CREATE TABLE context_package_warnings (
    warning_id TEXT PRIMARY KEY,
    context_package_id TEXT NOT NULL,
    warning_type TEXT NOT NULL,
    message TEXT NOT NULL,
    related_item_id TEXT,
    FOREIGN KEY (context_package_id)
      REFERENCES context_packages(context_package_id)
);
```

## Design notes
- Add foreign keys to actual project, asset, version and memory tables after inspecting their real names and key types.
- Add indexes for project, creation time, status and item lookup.
- Consider retention/expiry for context packages.
- Avoid storing full sensitive excerpts unless explicitly required.
- Store source references and hashes where possible.
- Record retrieval configuration and engine versions.
- Enforce permissions at retrieval time.
- Use migrations and test against a database copy.

Possible future tables such as candidate, feedback, explanation and provider-transfer records should be added only if needed.
