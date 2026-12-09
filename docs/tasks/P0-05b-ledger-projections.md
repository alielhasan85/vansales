# P0-05b — Ledger projections & rebuild
Module: — · Phase: P0 · Size: M · Budget: 1 session

## Goal
`stock_on_hand`, `customer_balance` and `salesman_cash` are updated in the posting transaction, and
`npm run ledger:rebuild` recomputes them from the ledgers to the same values.

## Scope
In:
- The three projection tables, as tenant tables with RLS.
- `packages/ledger`'s posting updates them in the same transaction, locking each row with
  `SELECT … FOR UPDATE`.
- `npm run ledger:rebuild`: recompute the projections from `journal_line` and `stock_movement`.
- A compare function (projection vs rebuild) used by the tests and, later, by the nightly check.
- The migration SQL, handed to the founder.
Out (explicitly not now): the nightly drift job and its alert (pg-boss, ADR-012); the credit and stock
checks that read the projections (M07, M04, M06); rollup tables.

## Context to load
- docs/architecture/ledger.md (the section above "Default chart of accounts")
- docs/architecture/ledger.md#default-chart-of-accounts-tenant-can-extend
- docs/architecture/ledger.md#rules
- docs/decisions/ADR-004-*

## Acceptance criteria
1. (test, property) After a random sequence of postings, reversals included, `ledger:rebuild` gives
   projections equal to the ones posting maintained.
2. (test) A posting that fails leaves every projection unchanged.
3. (test) Two concurrent postings on the same projection row serialize: both land, and the final value
   is their sum.

## Test plan
- Integration property test (fast-check, a small run count) against the DB as the app role: random
  postings, then rebuild and compare (criterion 1).
- A posting forced to fail after its projection update; projections compared before and after
  (criterion 2).
- Two connections post on the same row with a barrier between them (criterion 3).
- By hand: the founder reads the SQL and runs the migration.

## Notes / open questions
- High-risk lane (ledger): `/code-review high` + `/security-review`.
- Which accounts feed each projection, and are balances kept per currency or in base currency? Money
  rules: ask the founder.
- Does `ledger:rebuild` take a tenant id, or loop over tenants through an ADR-023 owner-defined
  function?
