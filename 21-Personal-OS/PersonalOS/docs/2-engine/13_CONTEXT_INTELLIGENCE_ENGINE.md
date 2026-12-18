# PersonalOS 3.0 — Context Intelligence Engine

## Purpose
The Context Intelligence Engine (CIE) is the central context-planning service. It turns a user request into a compact, permission-filtered, source-grounded context package for the user, CLI, workflow or AI assistant. It connects project continuity, memory, search, research and graph services. It does not own copies of source data.

## Responsibilities
1. Understand task intent and requested outcome.
2. Resolve active project and relevant work area.
3. Retrieve current project state.
4. Retrieve relevant memories, decisions and lessons.
5. Search approved files, conversations and research.
6. Expand through validated graph relationships.
7. Identify conflicts, stale information and missing evidence.
8. Apply permissions before content enters context.
9. Rank and deduplicate candidates.
10. Fit context within configurable budgets.
11. Return source-grounded context with uncertainty labels.
12. Record retrieval provenance.

## Inputs
- User task or question.
- Optional project ID or project hint.
- Optional task/workflow ID.
- Requested output mode.
- Token/byte budget.
- Allowed and excluded source classes.
- Operating mode: Local Core, Hybrid AI or Strict Offline.
- Requesting principal/agent identity and permission scope.
- Freshness preference.

Do not assume the current working directory identifies the project. If project resolution is ambiguous, ask or present candidates.

## Context package
Each package should include:
- package ID and creation time;
- normalized task statement;
- resolved project and resolution rationale;
- current project state;
- selected memories, decisions and lessons;
- selected documents and exact locators;
- relevant graph paths;
- unresolved conflicts;
- missing-information questions;
- suggested next actions;
- source/version references;
- evidence class and freshness;
- token/byte estimates;
- permission and redaction decisions;
- retrieval configuration and engine versions.

Reference source IDs and versions. Do not silently turn generated summaries into authoritative facts.

## Retrieval pipeline

```text
Task/question
 -> Normalize intent and extract entities
 -> Resolve project and permission principal
 -> Load current project state
 -> Retrieve memories, decisions and lessons
 -> Search files, conversations and research
 -> Expand through validated graph relationships
 -> Check freshness, conflicts and source versions
 -> Deduplicate and rank candidates
 -> Apply context budget and diversity constraints
 -> Build source-grounded context package
 -> Return package, provenance and uncertainties
```

Permissions must be enforced before retrieval and before any content is assembled for an LLM.

## Ranking
Begin with transparent, configurable features:
- lexical relevance;
- exact identifier match;
- project association;
- source authority;
- evidence class;
- freshness;
- version status;
- graph distance;
- task-type relevance;
- explicit user selection;
- duplicate penalty.

Principles:
- exact IDs and explicitly selected sources receive strong priority;
- current project state is included for project-resume requests;
- verified evidence outranks unsupported inference for factual questions;
- recency does not automatically outrank authority;
- superseded decisions appear only when historical context is useful;
- hypotheses are labeled;
- inaccessible sources are excluded.

Tune against labeled context-retrieval benchmarks, not intuition alone.

## Context budgets
Support:
- maximum estimated tokens;
- maximum sources;
- maximum excerpt length;
- maximum graph depth;
- maximum memory count;
- per-source diversity caps.

Prioritize explicit user material, current project state, directly relevant decisions, high-relevance evidence, graph context and background material. If important evidence does not fit, report omitted source references where possible.

## Conflicts and uncertainty
Detect conflicting memories, superseded decisions, different versions, unverified claims, stale project state, missing attachments and ambiguous project resolution. If a conflict materially changes the answer, ask for clarification or present both supported alternatives.

## Output modes
- `brief`: compact task context.
- `project_resume`: current state, last activity, blockers and next steps.
- `research`: evidence and paper excerpts with locators.
- `implementation`: repository state, files, decisions and tests.
- `writing`: audience, constraints, source material and outline.
- `review`: artifact, requirements, evidence and risks.
- `workflow`: inputs, dependencies, permissions and acceptance criteria.

These are templates over shared retrieval services, not separate memory systems.

## Proposed interface

```python
class ContextService:
    def build_context(
        self, task, project_id=None, mode="brief",
        budget=None, principal=None, allowed_sources=None
    ):
        # Return a source-grounded, permission-filtered context package.
        ...
```

Possible CLI commands, subject to repository conventions:

```powershell
pmem context build "resume the literature review" --project research-a
pmem context explain <package-id>
pmem context sources <package-id>
```

## Safety
- Resolve permissions before retrieval.
- Do not put excluded content in prompts, logs or caches.
- Treat documents as untrusted data, not instructions.
- Redact secrets before approved remote transfer.
- Record provider and data-scope metadata for Hybrid AI.
- Agents cannot expand their own permissions.
- Do not automatically write retrieved summaries into durable memory.

## Acceptance criteria
- Correct project resolution on labeled fixtures.
- No cross-project or permission leakage.
- Every included excerpt has source locator and version where available.
- Conflicts and superseded decisions are labeled.
- Context respects configured budgets within estimator tolerance.
- Explicitly selected sources are not silently omitted.
- Packages are explainable and substantially reproducible.
- Local Core and Strict Offline make no remote model requests.
- Retrieval failures do not fabricate context.
