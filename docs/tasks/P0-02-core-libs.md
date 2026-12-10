# P0-02 — Core libs: money, ids, time
Module: — · Phase: P0 · Size: M · Budget: 1 session

## Goal
`packages/domain` core helpers every module uses: Money (bigint minor units, currency, fx, allocation,
wire format), UUIDv7 and the tenant business date.

## Scope
In: the `Money` type and its arithmetic; adding across currencies only with an explicit fx rate;
allocation of a total across lines; conversion with a frozen `fx_rate` (document currency per one base
unit, ADR-025); parse and format of the decimal-integer wire string (ADR-025); UUIDv7; business date
from a UTC instant and an IANA timezone (ADR-010). One-line TSDoc on every export. Drop
`--passWithNoTests` from the root `test:domain` script once domain has tests.
Out (explicitly not now): number series (M01); price lists and discounts (M02); the Zod schemas and
routes that carry money (P0-04b and later); any DB column.

## Context to load
- docs/architecture/data.md
- docs/decisions/ADR-008-*
- docs/decisions/ADR-009-*
- docs/decisions/ADR-010-*
- docs/decisions/ADR-025-*

## Acceptance criteria
1. (test, property) For any total and any list of weights, the allocated parts sum exactly to the
   total: allocation never loses or creates a minor unit.
2. (test) Adding two amounts in different currencies without an fx rate throws.
3. (test) In Asia/Beirut, 23:30 UTC falls on the next local day, checked on a winter date (UTC+2, e.g.
   2026-01-15T23:30Z → 2026-01-16) and a summer date (UTC+3, e.g. 2026-07-15T23:30Z → 2026-07-16).
4. (test) UUIDv7s made at increasing times sort, as strings, in the order they were made.
5. (test) A money wire string round-trips to `bigint` and back unchanged, negatives and values above
   2^53 included; a non-integer string (`"1.5"`, `"1e3"`, `""`, `" 1"`) is rejected (ADR-025).

## Test plan
- Domain property tests (fast-check): allocation over random totals (negative, zero, above 2^53) and
  random weight lists (criterion 1); wire round-trip over random bigints (criterion 5).
- Domain unit tests: the currency mismatch (2), the two Beirut dates (3), UUIDv7 order across
  increasing timestamps (4), the rejected wire strings (5).
- `npm run test:domain` shows 100% branch coverage for these files.
- Integration, device: none.

## Notes / open questions
- High-risk lane (money): `/code-review high` + `/security-review`.
- The domain is pure (no `Date.now()`, no `Math.random()`). Does `uuidv7()` take the clock and random
  bytes as arguments, or live outside `packages/domain`?
- The rounding rule for fx conversion isn't written anywhere: ask the founder before coding it.
- The business date runs on the phone too: check that Hermes (Expo) supports `Intl` with a `timeZone`
  before choosing it; a timezone library would need an ADR. Lint can't see host-timezone reads
  (`Intl.DateTimeFormat` without `timeZone`, `Date#getHours` and the other local getters): always
  pass the tenant's `timeZone`.
- How weights are typed (bigint, integer ratios) and how remainders are spread are the plan's choice.
