# ADR-027: Fx conversion rounds half away from zero; LBP has 0 minor units
Status: Accepted · 2026-12-10 · Extends ADR-009, ADR-025

**Context:** Converting an amount with a frozen `fx_rate` (ADR-025) yields fractions of a minor unit, and
nothing said how to round them or how many minor units each currency has. ISO 4217 gives LBP 2.

**Decision:**
- Fx conversion rounds half away from zero to the target currency's minor unit (2.5 → 3, -2.5 → -3),
  in both directions (document → base and base → document). This matches Postgres `round(numeric)` and
  Excel's `ROUND`, so a report or an accountant's spreadsheet reproduces the stored amount.
- Minor units: USD 2, LBP 0. CLDR, and so `Intl.NumberFormat`, agrees. The table lives in
  `domain/money`, next to the conversion (P0-02b). A currency missing from it throws.

**Rejected:**
- Half-even (banker's rounding): less bias over many conversions, but it differs by one unit from
  Postgres `round(numeric)` and Excel on every tie, so reconciliations wouldn't match.
- LBP with 2 minor units (ISO 4217): LBP is priced and paid in whole pounds, so the two digits would
  always be 0 and every LBP price, receipt and report would carry a scale for nothing.

**Consequences:** P0-02b builds the conversion and the digits table. A stored LBP amount is whole
pounds; the column type and the wire format don't change (ADR-025). A new currency (GCC tenants) is a
new row in the table, with its digits checked against CLDR.
