# P0-08 — SPIKE: offline push/pull round trip
Module: — · Phase: P0 · Size: M · Budget: 1 session

## Goal
A minimal outbox in `packages/sync`'s client engine pushes to and pulls from `/v1/sync/hello`, `push`
and `pull` with one command type, and a replay harness proves the round trip idempotent.

## Scope
In: `packages/sync` protocol types, server handlers for hello, push and pull, and the client engine
with its outbox (run in Node); one command type; the `change_xid` pull cursor; a replay harness that
records a session and plays it back.
Out (explicitly not now): the phone UI and the expo-sqlite store; real business commands (M06); device
binding and number-series top-up in hello (M01); scope growth and shrink; the exceptions queue.

## Context to load
- docs/architecture/sync.md#principles
- docs/architecture/sync.md#device-side
- docs/architecture/sync.md#endpoints
- docs/architecture/sync.md#tests-required
- docs/decisions/ADR-007-*
- docs/decisions/ADR-008-*

## Acceptance criteria
1. (test) Given a batch, when it is pushed twice, or its items arrive out of order across batches,
   then server state equals one in-order push, and each repeated item answers `duplicate`.
2. (test) A recorded offline session replays to identical server state on every run.
3. (test) Given two transactions where the one that started first commits last, when the device pulls
   between and after the commits, then it receives both rows, each exactly once.

## Test plan
- Integration (API + DB): Vitest drives the client engine in Node against the API in-process and the
  docker compose DB, as the app role under RLS.
- Replay fixture: 100+ commands with connectivity gaps, duplicates and out-of-order batches
  (sync.md#tests-required), replayed into a fresh DB and compared (criterion 2).
- Late commit: two DB connections hold their transactions open in a fixed order (criterion 3).
- Device: none.

## Notes / open questions
- High-risk lane (sync): `/code-review high` + `/security-review`.
- Needs P0-03a/b (DB, RLS) and P0-04a (API) first.
- The one command type and the table it writes: a throwaway spike table or a real master table?
  Decide in the plan.
- With no device binding yet (M01-I2 has no task), pushes carry a test device id.
- Spike: findings (protocol changes, batch timings) move to sync.md or an ADR at `/end-session`; this
  file is then deleted.
