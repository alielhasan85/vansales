# M03 — Suppliers & procurement
Phase: P4 (basic receipt and supplier price in P1)

## Owns (entities)
Supplier, SupplierPrice (the transfer price when the supplier is the tenant's own farm), PurchaseReceipt,
PurchaseReceiptLine, Lot, SupplierPayment

## Invariants (must always hold; each has a test named with its ID)
- **M03-I1** Receipt posts Inventory Dr / AP Cr at supplier price.
- **M03-I2** Lots carry production/expiry dates when product requires them.

## Commands to build (writes)
setSupplierPrice, receiveGoods, paySupplier

## Events emitted (outbox)
goods.received

## Open issues
- Input VAT on purchases has no account or posting row yet. Agree both in
  [ledger.md](../architecture/ledger.md) before M03's purchase VAT is built (P4).

## Code
Generated (ADR-021): [public API](../generated/api/m03-suppliers-procurement.md) · [invariant tests](../generated/invariants.md)
