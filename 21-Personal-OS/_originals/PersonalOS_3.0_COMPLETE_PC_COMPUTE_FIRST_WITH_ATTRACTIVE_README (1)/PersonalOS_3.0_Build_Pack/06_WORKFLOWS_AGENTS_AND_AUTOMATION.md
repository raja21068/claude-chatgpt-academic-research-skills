# PersonalOS 3.0 — Workflows, Agents and Automation

## 1. Objective

Coordinate repeatable work across skills and AI assistants without creating competing memory stores or granting uncontrolled autonomy.

## 2. Logical agent roles

These are roles, not a requirement to run separate models or processes.

| Role | Responsibility |
|---|---|
| Coordinator | Plan, route and track work |
| Researcher | Find papers and extract evidence |
| Analyst | Compare methods, data and findings |
| Writer | Draft reports and artifacts |
| Developer | Implement and test code |
| Reviewer | Challenge assumptions and inspect quality |
| Librarian | Propose memory and relationship updates |
| Verifier | Check deliverables against acceptance criteria |

Start with deterministic CLI tools and existing skills. Add parallel agents only where measurable benefits justify the coordination overhead.

## 3. Workflow definition

A workflow should describe:
- stable workflow ID and version;
- purpose;
- input schema;
- output schema;
- task steps;
- dependencies;
- required permissions;
- approval points;
- timeout and retry policy;
- validation criteria;
- recovery behavior.

## 4. Workflow execution lifecycle

```text
Request
  -> Plan
  -> Permission check
  -> User approval if required
  -> Execute bounded steps
  -> Validate outputs
  -> Record artifacts and provenance
  -> Propose memory/handoff updates
  -> Complete or suspend with clear reason
```

Persist state so interrupted workflows can resume. A retry must not duplicate a consequential action. Use idempotency keys or explicit action-state checks.

## 5. Example research workflow

1. Define research question and scope.
2. Search approved literature collections.
3. Extract relevant sections and citations.
4. Build an evidence matrix.
5. Compare methods and results.
6. Draft a report.
7. Verify claims against original sources.
8. Present uncertainties and limitations.
9. Request user approval.
10. Record final artifact, input versions and handoff.

## 6. Approval model

Require explicit approval for:
- installing software or dependencies;
- changing global assistant settings or hooks;
- scanning additional roots;
- moving, renaming or overwriting real files;
- external uploads or publishing;
- sending messages;
- scheduled jobs;
- consequential workflow actions;
- changing retention or backup policies.

Approval should refer to the exact proposed action and target, not a vague blanket permission.

## 7. Shared assistant interface

Proposed common operations:

```text
get_project_context(project_id)
search_knowledge(query, filters)
retrieve_memories(query, project_id)
find_related_assets(asset_id)
propose_memory(record)
record_decision(decision)
create_handoff(project_id)
verify_artifact(artifact_id, checklist)
request_approval(action_plan)
```

These are design-level names. Match implementation conventions during development.

## 8. Artifact lineage

Each generated artifact should record:
- task ID;
- agent/skill identity;
- project ID;
- input asset and version IDs;
- output path and hash;
- creation time;
- validation status;
- approval status.

Do not mark an artifact authoritative merely because its filename contains `FINAL`.

## 9. Proactive automation

Start with non-destructive recommendations:
- stalled project notices;
- stale memory reminders;
- unfinished task summaries;
- failed indexing alerts;
- backup status;
- research connections;
- proposed next steps.

Do not silently edit project files, clean folders or initiate external actions.

## 10. Operational constraints

- Persistent bounded job queue.
- Explicit concurrency and resource limits.
- Cancellation and timeout support.
- Retry with backoff.
- Dead-letter handling.
- Redacted logs.
- No default always-on daemon.
- No unbounded agent loops.
- Clear local versus remote model routing.
