# <ID> — <title>
Module: Mxx · Phase: Px · Size: S/M · Budget: <n> sessions

## Goal
One sentence: what will exist after this task.

## Scope
In: …
Out (explicitly not now): …

## Context to load
Sections, not whole docs (`doc#heading`). `/start-session` always searches the API map, so don't list it.
- docs/modules/Mxx-….md
- docs/architecture/….md#<heading> (only if needed)
- docs/decisions/ADR-0xx-* (only if needed)

## Acceptance criteria
Each one marked **test** (logic, proven by a Vitest test; an invariant uses its ID, `Mxx-In`) or
**hand** (what a person must see: Arabic/RTL, printing, a real phone, a flow).
1. (test) Given … when … then …
2. (hand) Setup … → action … → expected result …

## Test plan
- Domain unit/property tests: …
- Integration (API + DB + RLS): …
- Device / by hand: …

## Notes / open questions
Spikes: findings (chosen model, measured numbers, settings) move to an ADR at `/end-session`; this file
is then deleted.
