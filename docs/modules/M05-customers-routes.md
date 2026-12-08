# M05 — Customers & routes
Phase: P2 (routes P3)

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
None.

## Code
Generated (ADR-021): [public API](../generated/api/m05-customers-routes.md) · [invariant tests](../generated/invariants.md)
