# P0-05a — Ledger tables & posting
Module: — · Phase: P0 · Size: M · Budget: 1 session

## Goal
`journal`, `journal_line` and `stock_movement` exist under RLS and immutable in the DB, and
`packages/ledger` posts a balanced journal with its stock movements in one transaction.

## Scope
In:
- The three tables, as tenant tables with RLS, carrying the columns and dimensions in ledger.md;
  `reverses_journal_id` on `journal`.
- The app role has INSERT and SELECT only on them; a trigger rejects UPDATE and DELETE for every role
  (ADR-022).
- The balance check (Σdebit = Σcredit in base currency per journal) as a pure function in
  `packages/domain`.
- `packages/ledger`: post a journal, its lines and its movements in one transaction after the domain
  check; reverse a journal by posting its negation, linked by `reverses_journal_id`.
- The migration SQL, handed to the founder.
Out (explicitly not now): projections and rebuild (P0-05b); the posting rules for business events
(each module's task, ledger.md); stock and credit checks.

## Context to load
- docs/architecture/ledger.md (the section above "Default chart of accounts")
- docs/architecture/ledger.md#rules
- docs/architecture/data.md
- docs/decisions/ADR-004-*
- docs/decisions/ADR-016-*
- docs/decisions/ADR-022-*

## Acceptance criteria
1. (test, property) A posting succeeds if and only if its lines balance in base currency; a rejected
   posting writes no row to any ledger table.
2. (test) UPDATE and DELETE on posted `journal`, `journal_line` and `stock_movement` rows fail in the
   DB, both as the app role and as the owner.
3. (test) A reversal posts a new journal, linked by `reverses_journal_id`, whose lines net the
   original's to zero per account and dimension.

## Test plan
- Domain property tests (fast-check): random line sets are accepted iff they balance; 100% branch
  coverage.
- Integration (DB + RLS): post random balanced journals with movements; a failure forced mid-post
  leaves zero rows (criterion 1); UPDATE/DELETE as each role (criterion 2); reversal sums (criterion 3).
- By hand: the founder reads the SQL and runs the migration.

## Notes / open questions
- High-risk lane (ledger, schema): `/code-review high` + `/security-review`.
- The dimension columns (location, van, salesman, customer, supplier, product, work day) point at
  tables that don't exist in P0: plain uuid columns now and foreign keys later (expand/contract), or
  another way? Ask.
- Is `journal_line`'s account a code, or a key into a per-tenant chart of accounts table (the default
  chart lets a tenant extend it)? Ask.
- Where the balance check sits in `packages/domain`: the ledger belongs to no single module.
