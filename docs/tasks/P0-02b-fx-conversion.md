# P0-02b — Fx conversion with a frozen rate
Module: — · Phase: P0 · Size: S · Budget: 1 session

## Goal
`domain/money` converts an amount between a document currency and the base currency with a frozen
`fx_rate`, rounding the same way on the phone, the server, Postgres and Excel.

## Scope
In: the minor-units table (USD 2, LBP 0, ADR-027); parsing the `fx_rate` decimal string, quoted as
document currency per one base unit (ADR-025); conversion document → base and base → document,
computed exactly in bigint and rounded half away from zero to the target's minor unit (ADR-027).
One-line TSDoc on every export.
Out (explicitly not now): where rates come from and who sets them (M02 or M08); storing `fx_rate`
and the base amount on documents and lines (the first document task); multi-currency tenders (M06).

## Context to load
- docs/decisions/ADR-025-*
- docs/decisions/ADR-027-*
- docs/architecture/data.md
- docs/architecture/ledger.md (the base-currency line only)

## Acceptance criteria
1. (test) An exact tie rounds half away from zero in both directions and both signs: 445 LBP at
   89000 LBP/USD → 1 cent and -445 LBP → -1 cent; 1 cent at 150 LBP/USD → 2 LBP and -1 cent → -2 LBP.
2. (test, property) For any amount and any positive rate, the result is within half a minor unit of
   the exact value, and a tie goes away from zero.
3. (test) A currency missing from the minor-units table throws, and so does an unknown currency pair
   (the amount's currency is neither the document nor the base currency).
4. (test) A rate that isn't a positive decimal string (`"0"`, `"-1"`, `"1e3"`, `""`, `" 1"`) is
   rejected.

## Test plan
- Domain unit tests: the four ties of criterion 1, the throws of criteria 3 and 4.
- Domain property test (fast-check): criterion 2 over random bigint amounts (above 2^53 included)
  and random decimal rates.
- `npm run test:domain` stays at 100% coverage.
- Integration, device: none.

## Notes / open questions
- High-risk lane (money): `/code-review high` + `/security-review`.
- A document's lines and its total can't both be converted independently and still sum: decide
  whether the base total is converted once and `allocate()`d across lines (ledger.md balances in base
  currency), or leave that to the first document task.
- How many decimals a rate may carry, and whether the rate is a type (`FxRate`) or a plain string.
