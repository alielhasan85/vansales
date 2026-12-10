# M02 — Catalog & pricing
Phase: P1–P2

## Owns (entities)
Product, Unit, UnitConversion, Barcode, PriceList, PriceListItem, TaxRate, Promotion,
FxRate (daily, per tenant + currency, synced to the device at day open)

## Invariants (must always hold; each has a test named with its ID)
- **M02-I1** A sellable product has at most one active barcode, and an active barcode belongs to one product
  per tenant.
- **M02-I2** A price resolves deterministically: customer list → group list → default list.
- **M02-I3** Price below floor is impossible without permission.

## Commands to build (writes)
createProduct, setBarcode, setPrice, publishPriceList, setFxRate

## Events emitted (outbox)
priceList.published

## Open issues
- Packing units (e.g. a carton of 12 packs loaded or sold as one line): needed? Each pack size is already its own
  product ([data.md](../architecture/data.md)); `Unit` and `UnitConversion` stay only if yes. Ask the founder
  when M02 is built.
- Price change while vans are offline: on push the server re-runs the rules with today's state
  ([sync.md](../architecture/sync.md#endpoints)), so a sale priced before a midday change would be rejected.
  Price lists effective from a business date, and each invoice line keeps the list version it used? Ask the
  founder when M02 is built (P1).
- Promotions: which offer types Naya needs (e.g. buy 10, get 1 free), and the free-goods posting row in
  [ledger.md](../architecture/ledger.md) (stock leaves with no sale). Agree both before `Promotion` is built.

## Code
Generated (ADR-021): [public API](../generated/api/m02-catalog-pricing.md) · [invariant tests](../generated/invariants.md)
