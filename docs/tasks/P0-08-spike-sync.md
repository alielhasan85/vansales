# P0-08 — SPIKE: offline push/pull round trip
Module: — · Phase: P0

## Goal
Minimal outbox on device + /v1/sync/hello|push|pull with one command type; replay test harness.

## Context to load
- docs/architecture/sync.md
- docs/decisions/ADR-007-*

## Acceptance criteria
1. Duplicate and out-of-order pushes are idempotent.
2. Recorded offline session replays to identical server state.
3. A row whose transaction commits after a later one is still pulled.

## Test plan
Automated tests for every criterion where possible; spikes end with a findings note in this file.
