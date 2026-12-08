# M12 — Reporting & dashboards
Phase: P2+

## Owns (entities)
Rollup tables, SavedReport, DailySummary

## Invariants (must always hold; each has a test named with its ID)
- **M12-I1** Reports read rollups/ledgers, never mutate.
- **M12-I2** Every figure traceable to ledger lines (drill-down).

## Commands to build (writes)
buildDailySummary(job), sendSummary(job)

## Events emitted (outbox)
—

## Open issues
None.

## Code
Generated (ADR-021): [public API](../generated/api/m12-reporting.md) · [invariant tests](../generated/invariants.md)
