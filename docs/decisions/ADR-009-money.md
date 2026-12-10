# ADR-009: Money as bigint minor units + currency, fx frozen per document
Status: Accepted · extended by ADR-025, ADR-027

**Context:** Floats corrupt money; LBP values overflow int32; Lebanon is dual-currency.

**Decision:** `Money` type in domain; bigint storage; fx_rate and base amount stored on each document/line.

**Rejected:**
- Floats: they corrupt money.
- int32: LBP values overflow it.

**Consequences:** Exact arithmetic; historical reports never change when rates change.
