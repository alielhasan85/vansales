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

## Code
Generated (ADR-021): [public API](../generated/api/m06-van-operations.md) · [invariant tests](../generated/invariants.md)
