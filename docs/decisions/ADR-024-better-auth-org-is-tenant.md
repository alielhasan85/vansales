# ADR-024: Better Auth's organization is M01's tenant; one table each
Status: Accepted · 2026-12-08 · Extends ADR-013

**Context:** Better Auth's organization plugin brings organization, member and invitation tables. They
overlap M01's Tenant and Membership, and two copies of who belongs where would drift.

**Decision:**
- organization = `tenant`, member = `membership`, invitation = `invitation`. Better Auth's model and field
  names are mapped onto M01's tables: one table each, no copy. IDs are UUIDv7 (ADR-008).
- M01 is the only writer. Its commands call Better Auth's API; nothing else writes these tables.
- `membership.role` holds an M01 role key. Permissions resolve through M01: Role → permission keys.
  Better Auth's access-control plugin is not used.
- **Order:** the DB task creates these tables from Better Auth's generated Prisma schema (renamed), with
  RLS (ADR-023). The auth task then wires login on top. If a rename isn't supported, the DB task stops and asks.

**Rejected:**
- Better Auth's own tables plus M01 copies kept in sync: two sources of truth for membership.
- Better Auth's access-control plugin: permissions would live in two places, M01 roles and plugin roles.

**Consequences:** A Better Auth upgrade that changes its schema is a reviewed migration on M01's tables.
The mapping is listed in [M01](../modules/M01-tenancy-devices.md).
