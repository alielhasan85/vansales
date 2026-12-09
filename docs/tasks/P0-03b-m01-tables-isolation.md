# P0-03b — M01 tables, isolation test & seed
Module: M01 · Phase: P0 · Size: M · Budget: 1 session

## Goal
M01's `role`, `permission`, `device` and `audit_log` tables exist under RLS, one isolation test covers
every tenant table, and `npm run db:seed` creates the demo tenant Naya Farms.

## Scope
In:
- `role` (tenant table: an M01 role key and its permission keys); `permission` (the global key
  catalogue, ADR-023); `device` (tenant table); `audit_log` (tenant table, append-only).
- RLS on each tenant table. On `audit_log` the app role has INSERT and SELECT only, and a trigger
  rejects UPDATE and DELETE for every role.
- One isolation test driven by the catalogue: every table with a `tenant_id` column.
- `npm run db:seed` (local only): Naya Farms, an owner user who is a member, the permission catalogue
  and its roles. Safe to run again.
- The migration SQL, handed to the founder.
Out (explicitly not now): DeviceBinding and NumberSeries (M01-I2…I4 have no task yet); M01's commands
(inviteUser, assignRole, registerDevice…); writing `audit_log` from commands; login (P0-04c).

## Context to load
- docs/architecture/security.md#tenancy
- docs/architecture/security.md#anti-fraud-controls-each-is-a-test-case (the audit log line)
- docs/architecture/data.md
- docs/modules/M01-tenancy-devices.md
- docs/decisions/ADR-015-*
- docs/decisions/ADR-023-*

## Acceptance criteria
1. (test) Under tenant A, tenant B's rows in **every** tenant table can't be read, inserted, updated or
   deleted; a table with a `tenant_id` column and no RLS policy makes the test fail.
2. (test) The app role's UPDATE and DELETE on `audit_log` fail.
3. (test) `npm run db:seed` creates Naya Farms; running it a second time leaves the same rows.

## Test plan
- Integration (DB + RLS), as the app role: the isolation test lists tables from
  `information_schema.columns` and runs the A/B read/write checks on each (criterion 1). A fixture
  table with `tenant_id` and no policy, created and rolled back as the owner, must make the check fail.
- `audit_log`: UPDATE and DELETE as the app role fail on the grant; as the owner, on the trigger.
- Seed: run twice against a fresh DB, compare row counts and ids (criterion 3).
- By hand: the founder reads the SQL and runs the migration.

## Notes / open questions
- High-risk lane (schema, RLS): `/code-review high` + `/security-review`.
- How a role holds its permission keys (a join table or an array column) is the plan's choice.
- The tenant's timezone (Asia/Beirut) and base currency (USD) need a home: `tenant` columns or
  `tenant_setting` (ADR-018)? The seed needs it; ask.
- `audit_log` columns come from security.md: who, what, when, device, GPS, before/after.
