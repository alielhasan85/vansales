# M04 — Inventory (warehouses + vans)
Phase: P1–P2

## Owns (entities)
Location(WAREHOUSE|VAN), StockMovement, StockOnHand(projection), StockCount, Transfer

## Invariants (must always hold; each has a test named with its ID)
- **M04-I1** Van on-hand never negative.
- **M04-I2** On-hand projection == Σ movements (nightly verification).
- **M04-I3** Load-out requires salesman acceptance at day open.

## Commands to build (writes)
transfer(loadOut/loadIn), countStock, recordDamage, adjust(owner)

## Events emitted (outbox)
stock.variance

## Open issues
- Costing method: moving average or FIFO by lot. It decides COGS (5000) and `stock_movement.unit_cost`. Ask the
  founder when M04 is built (P1's first sale posts COGS). Suggested default: weighted average per product across
  the tenant (one farm at one transfer price makes it that price); FIFO by lot when lots arrive (P4). Low
  regret: each movement keeps its own `unit_cost`, so a later switch changes only new movements.
- Returnable trays and crates ([BACKLOG.md](../BACKLOG.md)): even if they're built later, choose the model before
  M04's stock tables, e.g. whether trays a customer holds are a stock location. Ask the founder when M04 is
  built.

## Code
Generated (ADR-021): [public API](../generated/api/m04-inventory.md) · [invariant tests](../generated/invariants.md)
