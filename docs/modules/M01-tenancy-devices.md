# M01 — Tenancy, users, devices
Phase: P0

## Owns (entities)
Tenant, User, Membership, Invitation, Role, Permission, Device, DeviceBinding, NumberSeries

Better Auth mapping ([ADR-024](../decisions/ADR-024-better-auth-org-is-tenant.md)): organization → `tenant`,
member → `membership`, invitation → `invitation`; its core `user`, `session`, `account`, `verification` are global
tables ([ADR-023](../decisions/ADR-023-tenancy-global-tables-jobs.md)). Only M01 writes or queries them.

## Invariants (must always hold; each has a test named with its ID)
- **M01-I1** A user acts only inside tenants they are a member of.
- **M01-I2** A salesman command is accepted only from an active bound device.
- **M01-I3** Number series ranges never overlap between devices.
- **M01-I4** A revoked device's unused numbers are closed; a closed number is used again only by an approved
  recovery of that device's printed invoice.

## Commands to build (writes)
inviteUser, assignRole, registerDevice, approveDevice, revokeDevice, reserveNumberSeries

## Events emitted (outbox)
device.revoked, user.invited

## Open issues
None.

## Code
Generated (ADR-021): [public API](../generated/api/m01-tenancy-devices.md) · [invariant tests](../generated/invariants.md)
