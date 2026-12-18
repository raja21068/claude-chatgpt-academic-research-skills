---
name: personalos-workflow-run
description: "Plan and execute an approved multi-step workflow with checkpoints and validation; use for repeatable processes that require multiple tools or files."
---

# PersonalOS Workflow Run

## Procedure
1. Identify workflow definition and version.
2. Validate inputs, permissions, dependencies and expected outputs.
3. Classify each step as read-only, reversible mutation or consequential action.
4. Preview the plan and request approval where required.
5. Execute with checkpoints, bounded retries and idempotency checks.
6. Validate outputs after each critical step.
7. Record run ID, step status, artifacts and errors.
8. Produce a handoff with exact next action.

## Output
Plan; approvals; run/step status; outputs; validation; errors; recovery path.

## Boundaries
Do not claim a workflow engine exists unless verified. Do not send, publish, delete, install, schedule or mutate external systems without explicit approval.
