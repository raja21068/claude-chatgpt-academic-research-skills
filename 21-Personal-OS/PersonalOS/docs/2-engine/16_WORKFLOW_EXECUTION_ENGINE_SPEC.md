# PersonalOS 3.0 — Workflow Execution Engine

## Execution model
Begin with a bounded Python job runner and persistent SQLite state. Do not add a distributed broker or always-on service unless measured requirements justify it.

## Workflow definition
Versioned workflow ID, description, input/output schema, steps and dependencies, required permissions, approvals, timeout, retry and idempotency policy, validation checks and recovery instructions.

## Job states
`proposed`, `awaiting_approval`, `queued`, `running`, `succeeded`, `failed`, `cancelled`, `blocked`, `needs_review`.

Validate every state transition. Terminal jobs must not silently restart.

## Idempotency
Before retrying a consequential step, inspect recorded state, check whether the effect already occurred, verify target and content hash, and require review if ambiguous. Use idempotency keys where appropriate.

## Approval
Bind approval to exact action, target, input/version, proposed effect, approver, timestamp and invalidation conditions. A changed plan requires new approval.

## Reliability
Bounded retries with backoff, timeouts, cancellation, persistent checkpoints, dead-letter state, redacted errors, restart recovery and resource/concurrency limits.

## Human control
Require explicit approval for file mutations, external transmission, publishing, installation, messages, scheduled jobs and consequential actions.

## Acceptance
Interrupted runs resume safely; retries do not duplicate actions; changed targets invalidate approvals; cancellation works; outputs pass validation; artifact lineage is complete.
