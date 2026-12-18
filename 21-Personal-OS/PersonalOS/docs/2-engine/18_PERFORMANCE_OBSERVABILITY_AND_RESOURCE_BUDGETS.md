# PersonalOS 3.0 — Performance, Observability and Resource Budgets

## Measure first
Record baseline measurements before optimization using the same corpus and machine.

## Metrics
Cold/warm query latency, p50/p95, indexing and extraction throughput, queue age/retries, database/index size, memory/CPU/disk use, dashboard startup, context assembly and model inference latency.

## Resource limits
Configurable worker count, concurrent extraction, file size, archive expansion, OCR concurrency, embedding batch, context size, graph depth, job duration, retry count and concurrency. Use conservative defaults. Do not hydrate cloud files automatically.

## Observability
Use structured, redacted events. Log IDs and outcomes, not full private content. Jobs expose state, timestamps, duration, attempts, references and error category.

## Reliability indicators
Failed/stuck jobs, stale indexes, missing locations, extraction failures, backup age, restore-test age, database integrity, permission denials and context source completeness.

## Targets
Any latency values in the roadmap are targets, not guarantees. Validate on the actual Windows device and corpus. Record hardware, storage, corpus size, cache state and power mode.

## Acceptance
Resource limits work, large files do not indefinitely block interactive CLI, jobs can be cancelled, test secrets do not appear in logs and p50/p95 reports are reproducible.
