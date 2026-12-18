# PersonalOS 3.0 — Final Integration Decisions and Build Order

## 1. Decision

PersonalOS remains a Windows-first Python/SQLite/Markdown system. Claude Code is the primary implementation and agent interface. The architecture will borrow useful product patterns from Cowork/Claude Code guides without adopting their platform-specific assumptions.

## 2. Canonical information map

| Information | Canonical home |
|---|---|
| System-wide instructions and safety rules | Concise root `CLAUDE.md` |
| User profile and preferences | Existing `PROFILE.md` or one canonical profile record; no duplicate profile |
| Project current state | Existing `projects/<slug>/NOW.md` |
| Decisions | Existing canonical project/system decision store |
| Session history | Existing `log.jsonl` / transcript-derived records |
| Reusable lessons | Existing `lessons/lessons.jsonl` |
| Structured asset/version metadata | Existing SQLite registry, after audit |
| Deep reference knowledge | Existing approved project/document library |
| Reusable procedures | `skills/custom/*/SKILL.md` |
| Deterministic safety enforcement | Existing guard and policies |
| Proposed memories | Memory candidate inbox, not published memory |
| Search/graph/vector indexes | Derived, rebuildable indexes |
| Live changing data | Query the authoritative connected system when needed; avoid stale copies |

## 3. Adopt the four memory types

Map them onto existing components:

- Working memory: current task and assembled CIE context package.
- Declarative memory: profile, stable project facts, decisions and validated knowledge.
- Episodic memory: existing session logs, job history and artifact history.
- Procedural memory: skills, hooks and workflow definitions.

Do not create a second parallel memory hierarchy unless Phase 0 proves the current model cannot support it.

## 4. Adopt workstations as task modes

Implement these as context/output presets over shared services, not separate agents or separate databases:

1. Project Operations — project status, tasks, handoffs and next steps.
2. Research & Synthesis — literature, evidence and citations.
3. Knowledge Discovery — universal search, graph exploration and connections.
4. Writing & Production — drafting and artifact creation.
5. Analysis & Decision — comparisons, options, evidence and decision logs.
6. System Maintenance — index, memory, backup and diagnostics.

## 5. Standard skill contract

Every skill should have:
- name and trigger/description;
- purpose;
- required preflight context;
- input contract;
- output contract;
- source/evidence rules;
- permissions and approval requirements;
- prohibited actions;
- validation checklist;
- handoff and memory-update behavior;
- version/changelog.

Skill classes:
- Work skills: produce task deliverables.
- Orchestration skills: route, onboard and show the command center.
- Guard skills/policies: apply safety requirements.
- Maintenance skills: diagnose and maintain the system.

## 6. Fixed command center

Create a stable command menu that does not change order on every run. Suggested sections:

**Daily**
- Resume a project
- Capture an idea or decision
- Search my knowledge
- Prepare for a meeting / task

**Research**
- Research a topic
- Compare papers/evidence
- Find related knowledge

**Weekly**
- Run weekly review
- Review stalled projects
- Review memory candidates

**System**
- Check PersonalOS health
- Review pending approvals
- Update profile / manage skills

The command center is a navigation surface. It should not independently execute consequential actions.

## 7. One-build sequence

The build should be executed as one coordinated program with internal phase gates, not as a series of disconnected redesigns.

### Gate A — Reconcile
- Inspect repository and original v2 files.
- Compare actual features to this pack.
- Confirm canonical sources of truth.
- Confirm Windows tool versions and approved roots.
- Produce one implementation plan and dependency map.

### Gate B — Foundation
- Preserve current CLI, registry, hooks, project pages, lessons and safety.
- Implement only missing migrations, interfaces and tests.
- Prove backup and restore.

### Gate C — Retrieval foundation
- Universal search, document locators, version correctness and benchmark.
- Memory lifecycle and conflict handling.
- Knowledge graph with provenance.

### Gate D — Context Intelligence
- Project resolution.
- Context retrieval and ranking.
- Budgeting, conflict surfacing and source explanations.
- Permission and offline-mode tests.

### Gate E — Daily operating experience
- Profile setup/update wizard.
- Fixed command center.
- Workstation modes.
- Standardized skills.
- Daily and weekly review.

### Gate F — Research and automation
- Evidence matrix and citation workflows.
- Persistent job queue.
- Orchestrator/worker only for independent complex tasks.
- Approval and resumability.

### Gate G — Dashboard and proactive system
- Build dashboard on shared APIs.
- Add evidence-backed recommendations.
- Add opt-in scheduled routines only after reliability tests.

### Gate H — Release
- Full regression, benchmark, security and restore tests.
- Update docs, status, handoff and changelog.
- Record known limitations.

## 8. Critical implementation constraints

- One authoritative database and memory source.
- No parallel Obsidian vault by default.
- No automatic migration of all Claude auto-memory into PersonalOS without review.
- No always-on agents in the first release.
- No remote connector without explicit approval.
- No unattended email sending, publishing or file mutation.
- No new graph/vector database without benchmark evidence.
- No duplicate task/calendar/CRM data if a live system already owns it.
- No unbounded context or root CLAUDE.md.
- No claiming completion without tests.

## 9. What “build once” means

Use one master build plan and one canonical set of specifications. The coding agent should inspect once, reconcile once, implement in dependency order, run one integrated test/acceptance program and produce one release report.

This does not mean skipping approval for destructive or external actions. Those actions still require explicit user approval. Avoid repeated architecture redesigns: any new proposal must be recorded as a change request against the approved architecture.
