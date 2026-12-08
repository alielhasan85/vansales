# ADR-003: Business rules in a pure shared domain package
Status: Accepted

**Context:** Offline phone and server must make identical decisions (price, credit, stock, totals).

**Decision:** `packages/domain`: pure functions, no I/O, 100% branch coverage, property tests for money/ledger invariants.

**Consequences:** Rules written once, tested once, run in two places. Any rule outside domain is a review blocker.
