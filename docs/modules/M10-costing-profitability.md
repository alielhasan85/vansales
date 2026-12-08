# M10 — Costing & profitability
Phase: P3

## Owns (entities)
VanCost, CostAllocationRule, ProfitRollup. Reads expenses from M08.

## Invariants (must always hold; each has a test named with its ID)
- **M10-I1** Profit is computed above transfer price (COGS).
- **M10-I2** Fixed costs allocated by configurable rule (per day / per km / per crate).

## Commands to build (writes)
setVanCost, buildRollups(job)

## Events emitted (outbox)
—

## Open issues
None.

## Code
Generated (ADR-021): [public API](../generated/api/m10-costing-profitability.md) · [invariant tests](../generated/invariants.md)
