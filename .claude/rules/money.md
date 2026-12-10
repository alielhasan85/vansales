---
paths:
  - "**/*{money,Money,price,Price,pricing,Pricing,currency,Currency,fx,Fx}*"
  - "**/m02-catalog-pricing/**"
  - "**/m07-credit-control/**"
  - "**/m08-cash-settlement/**"
---

# Money (ADR-009, ADR-025)

- **Money = `bigint` minor units + 3-letter currency.** Never `number`, never floats, never
  `parseFloat`, `toFixed` or `Math.round` on an amount.
- **Only the domain `Money` helpers** do arithmetic, rounding and allocation (splitting a total across
  lines). Find them in `docs/generated/api/`; never write a second helper.
- **Different currencies never add without an explicit fx rate.** Each document and line stores the
  original amount, currency, frozen `fx_rate` and base amount. Reports never re-convert history.
- **Base currency per tenant** (USD for Naya Farms). LBP amounts are large, so bigint is mandatory.
- **Prices come from price lists (M02),** never typed by the salesman. A discount is capped by
  permission and logged with a reason.
- **On the wire and on the device (ADR-025):** JSON `{ "amount": "<minor units, decimal-integer string>",
  "currency": "USD" }`; Zod checks `^-?\d+$` and transforms to `bigint`. `fx_rate` is a decimal string
  (document currency per one base unit), parsed once by `parseFxRate` into `FxRate` (ADR-028). Device SQLite stores TEXT, converted at the repository boundary;
  no money arithmetic in device SQL.

Docs: ADR-009 · ADR-025 · ADR-028 · `docs/architecture/data.md` · `docs/architecture/ledger.md`
