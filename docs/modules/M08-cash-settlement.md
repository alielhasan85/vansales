# M08 — Cash custody & settlement
Phase: P1 (cash settlement), P2 (currencies, expenses)

## Owns (entities)
SalesmanCash(projection), Settlement, SettlementLine, Deposit, Variance, Expense

## Invariants (must always hold; each has a test named with its ID)
- **M08-I1** Expected cash is computed, never typed by salesman.
- **M08-I2** Variance is posted to salesman receivable or cash over/short — never ignored.
- **M08-I3** Settled day is locked.

## Commands to build (writes)
submitDay, settleDay, recordDeposit, recordExpense (receipt photo; category = expense account)

## Events emitted (outbox)
settlement.variance

## Open issues
- Per-currency cash: expected vs counted cash per currency, mixed USD + LBP tenders, change given in LBP, LBP cash
  rounding and its account. Ask the founder when M08 is built.

## Code
Generated (ADR-021): [public API](../generated/api/m08-cash-settlement.md) · [invariant tests](../generated/invariants.md)
