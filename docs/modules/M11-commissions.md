# M11 — Commissions
Phase: P3

## Owns (entities)
CommissionRule, CommissionEntry

## Invariants (must always hold; each has a test named with its ID)
- **M11-I1** Commission on collected amounts only.
- **M11-I2** Clawback on bad-debt write-off and returns.

## Commands to build (writes)
computeCommission(job), approvePayout

## Events emitted (outbox)
—

## Open issues
None.

## Code
Generated (ADR-021): [public API](../generated/api/m11-commissions.md) · [invariant tests](../generated/invariants.md)
