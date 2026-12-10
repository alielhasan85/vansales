# M06 — Van operations (mobile core)
Phase: P1–P2

## Owns (entities)
WorkDay, Visit, Invoice, InvoiceLine, Return, Collection(Payment), Allocation, NoSale, SyncException

## Invariants (must always hold; each has a test named with its ID)
- **M06-I1** A work day must be open to sell; one open day per salesman.
- **M06-I2** Every invoice: priced by list, credit-checked, stock-checked, numbered from device series.
- **M06-I3** Day close requires stock count + cash declaration.
- **M06-I4** A rejected device document stays an open exception until a supervisor resolves it with a reason.

## Commands to build (writes)
openDay, checkIn, createInvoice, createReturn, collect, recordNoSale, closeDay, voidInvoice(approval),
recoverInvoice(approval), resolveException(approval) ([sync.md](../architecture/sync.md): push, lost device)

## Events emitted (outbox)
invoice.posted, day.closed

## Open issues
- Does day close require a full outbox push first? A lost phone with unsynced sales
  ([sync.md](../architecture/sync.md#lost-or-broken-device)) depends on it. Ask the founder when M06 is built.
- Payment shape: a sale or collection paid in several parts (currency, method, amount), with change given in
  the other currency? It shapes the collection tables and postings from P1's first sale; settlement per
  currency is [M08](M08-cash-settlement.md#open-issues)'s side of it. Ask the founder when M06 is built.
  Suggested default: yes. A payment is a header plus tender lines (method, currency, amount, frozen `fx_rate`);
  change given is a negative cash line in its currency. A one-currency payment is then one line, so it costs
  little if LBP turns out rare.
- Returns by type: a sellable return has a posting row in [ledger.md](../architecture/ledger.md); damaged and
  expired customer returns don't (where the stock goes, which account). Agree them there before
  `createReturn` is built.
- Reasons: fixed tenant lists for returns, no-sales, voids and discounts (and M08's variances) instead of free
  text, so reports and fraud checks can count them? Ask the founder when M06 is built.
- Other sales modes: mature van-sales products also do pre-order and delivery. Not planned, but keep `Invoice`
  from assuming "sold from this van" (a ship-from location; an order apart from an invoice)? Decide before
  M06's tables.
- Field measures (share of visits that sell, planned stops visited, average order size) are M12's, but need
  `Visit` to record planned vs unplanned and check-in/out times. Decide before M06's tables.

## Code
Generated (ADR-021): [public API](../generated/api/m06-van-operations.md) · [invariant tests](../generated/invariants.md)
