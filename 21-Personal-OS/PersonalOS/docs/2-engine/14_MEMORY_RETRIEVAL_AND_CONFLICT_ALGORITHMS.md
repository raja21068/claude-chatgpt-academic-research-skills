# PersonalOS 3.0 — Memory Retrieval and Conflict Algorithms

## Record fields
A consequential memory should include: stable ID, type, concise claim, optional project, source asset/version/locator, creation time, verification time, evidence class, status, validity/review policy, supersession link and creator.

Evidence classes:
- `verified`: checked against reliable source or test;
- `user_stated`: explicitly supplied, not independently verified;
- `inference`: derived interpretation;
- `hypothesis`: proposed explanation requiring validation.

Repetition must never promote an inference to verified.

## Retrieval stages
1. Apply principal and project permissions.
2. Identify candidates by project, type and source scope.
3. Retrieve lexical candidates using FTS5.
4. Optionally retrieve local semantic candidates.
5. Merge using RRF or a benchmarked alternative.
6. Apply status and validity filters.
7. Detect conflicts and supersession.
8. Rank by task relevance, evidence, authority, freshness and explicit selection.
9. Return provenance and uncertainty.

## Freshness
Do not use one universal decay function. Project status may become stale quickly; stable definitions may not. Preferences should not expire merely due to age. Temporary task notes may need short review intervals. Freshness is a signal, not proof.

## Conflict handling
Signals include incompatible values for the same subject/predicate, overlapping validity periods, explicit correction, approved successor decisions and contradictory source excerpts.

Consider source authority, explicit approval, validity and direct evidence. Timestamp alone must not decide. If unresolved, preserve both records, create a conflict record and expose both.

## Supersession
Supersession is an explicit relationship, not deletion. Preserve old records and history.

## Metrics
Measure retrieval Recall@k/Precision@k, source attribution, conflict detection precision/recall, stale warning precision, duplicate rate and user correction rate.

## Failure behavior
If semantic models are unavailable, lexical retrieval still works. If a source is missing, mark it unavailable and do not imply the original evidence was checked.
