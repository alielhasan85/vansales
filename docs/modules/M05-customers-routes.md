# M05 — Customers & routes
Phase: P1 (basic list for cash sales), P2 (credit customers), routes P3

## Owns (entities)
Customer, CustomerGroup, Route, RouteStop, GeoPoint

## Invariants (must always hold; each has a test named with its ID)
- **M05-I1** Customer has geo pin + geofence radius before first credit sale.
- **M05-I2** Retired (never reused): credit terms moved to M07, now M07-I4.

## Commands to build (writes)
createCustomer, blockCustomer, planRoute

## Events emitted (outbox)
customer.blocked

## Open issues
- New customer met in the field: can a salesman add one offline (pending approval, cash only until approved)?
  [sync.md](../architecture/sync.md) today sends customer data only from server to device. Ask the founder
  when M05 is built.

## Code
Generated (ADR-021): [public API](../generated/api/m05-customers-routes.md) · [invariant tests](../generated/invariants.md)
