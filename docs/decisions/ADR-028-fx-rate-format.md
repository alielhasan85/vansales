# ADR-028: An fx_rate is a positive decimal (numeric(22,10)), parsed once into FxRate
Status: Accepted · 2026-12-10 · Extends ADR-025

**Context:** ADR-025 makes `fx_rate` a decimal string but caps neither its digits nor its decimals, and
nothing parsed it. Fx conversion (P0-02b) needs a fixed format before the first document column exists.

**Decision:**
- A rate is a positive decimal with at most 12 integer digits and 10 decimals: no sign, exponent, spaces
  or leading zeros (`^(0|[1-9]\d{0,11})(\.\d{1,10})?$`, then > 0). Trailing zeros pass, because that is
  how Postgres prints a `numeric(22,10)`.
- `parseFxRate` parses it once at the boundary into `FxRate` (exactly `units / 10^scale`, in bigint), the
  way `parseAmount` parses an amount. Domain code takes an `FxRate`, never the string.
- The column, when the first document task adds it, is `numeric(22,10)`.
- A same-currency pair (a USD document at a USD base) requires a rate of exactly 1.

**Rejected:**
- No cap: Excel keeps 15 significant digits, so a longer rate stops reconciling, and an unbounded string
  costs CPU on every parse.
- 6 decimals: too coarse for a rate quoted against a strong document currency (1/89500 at 6 decimals is
  0.000011, 1.5% off).
- A plain string: every caller would re-validate it, and a bad rate would surface mid-conversion instead
  of at the boundary.

**Consequences:** The first document task adds the `numeric(22,10)` column, a Zod schema that reuses
`parseFxRate`, and a `formatFxRate`. A tenant whose base is LBP would store rates cut at the 10th decimal
(0.0000111731…), so revisit the quote direction (ADR-025) before onboarding one.
