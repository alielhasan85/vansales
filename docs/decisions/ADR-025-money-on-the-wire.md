# ADR-025: Money on the wire and on the device is a decimal-integer string
Status: Accepted · 2026-12-08 · Extends ADR-009 · extended by ADR-027, ADR-028

**Context:** ADR-009 stores money as bigint. `JSON.stringify` throws on a BigInt, a JSON number loses
precision above 2^53, and SQLite returns an INTEGER to JavaScript as a number.

**Decision:**
- JSON: `{ "amount": "<decimal-integer string, minor units>", "currency": "USD" }`. Zod checks
  `^-?\d+$` and transforms the string to `bigint`.
- `fx_rate`: Postgres `numeric`, a decimal string on the wire. It is quoted as document currency per one
  base unit (89500 LBP per USD).
- Device SQLite: TEXT holding the same string, converted to bigint at the repository boundary. No money
  arithmetic in device SQL.

**Rejected:**
- JSON number: unsafe above 2^53, and LBP totals get there.
- SQLite INTEGER: read back as a JavaScript number, so precision is lost silently.

**Consequences:** One Zod schema for money serves the API, the generated client and the sync payloads.
Device-side sums and sorts on money happen in TypeScript, not in SQL.
