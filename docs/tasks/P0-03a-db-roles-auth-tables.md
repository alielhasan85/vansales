# P0-03a — DB roles & Better Auth tables under RLS
Module: M01 · Phase: P0 · Size: M · Budget: 1 session

## Goal
`packages/db` runs Prisma on local Postgres+PostGIS as a non-owner app role, and M01's `tenant`,
`membership` and `invitation` tables, built from Better Auth's generated schema, are isolated by RLS.

## Scope
In:
- `packages/db` with Prisma (ADR-016); docker compose with Postgres + PostGIS.
- Two DB roles: the owner runs migrations; the app role owns nothing and has no BYPASSRLS.
- Better Auth's **generated** Prisma schema (core + organization plugin), renamed per ADR-024:
  organization → `tenant`, member → `membership`, invitation → `invitation`, plus the global `user`,
  `session`, `account`, `verification`. IDs are UUIDv7 (ADR-008).
- RLS in `packages/db/sql/` (ADR-023): `tenant` shows only `id = app.tenant_id`; `membership` and
  `invitation` by `tenant_id`; `membership` also where `user_id = app.user_id`.
- A Prisma extension that runs each unit of work in a transaction with `app.tenant_id` and
  `app.user_id` set locally; test helpers to create tenants and run code as one of them.
- The migration SQL, handed to the founder (CLAUDE.md rule 2).
Out (explicitly not now): login, sessions and the API (P0-04c); `role`, `permission`, `device`,
`audit_log` and the seed (P0-03b); MinIO; Neon branches.

## Context to load
- docs/architecture/security.md#tenancy
- docs/architecture/data.md
- docs/modules/M01-tenancy-devices.md
- docs/ARCHITECTURE.md#environments
- docs/decisions/ADR-016-*
- docs/decisions/ADR-023-*
- docs/decisions/ADR-024-*

## Acceptance criteria
1. (test) Given tenants A and B, when a transaction runs with `app.tenant_id` = A, then B's rows in
   `tenant`, `membership` and `invitation` aren't returned, an INSERT carrying B's id fails, and an
   UPDATE or DELETE aimed at B's rows changes 0 rows.
2. (test) The app role owns no table and has no BYPASSRLS; with no `app.tenant_id` set, it sees no
   tenant rows.
3. (test) With `app.user_id` = U and no tenant set, `membership` returns exactly U's memberships, across
   tenants.

## Test plan
- Integration (DB + RLS): Vitest against the docker compose Postgres, connected as the app role; the
  tenants are created by a helper running as the owner. One test per criterion.
- Criterion 2 also reads the catalogue (`pg_roles.rolbypassrls`, `pg_tables.tableowner`).
- By hand: the founder reads the SQL and runs `npx prisma migrate dev --name <name>` in `packages/db`.
- Domain, device: none.

## Notes / open questions
- High-risk lane (schema, RLS, auth): `/code-review high` + `/security-review`.
- If Better Auth's schema can't be renamed onto `tenant`, `membership` and `invitation` (model or field
  mapping unsupported), stop and ask (ADR-024).
- UUIDv7 on Better Auth's rows: does Better Auth take a custom id generator, or does a DB default make
  the id? Check before writing the schema.
- A tenant picker needs tenant names, but `tenant` shows only `id = app.tenant_id`. Read each name
  under its own tenant, or does `tenant` need a policy like `membership`'s? Ask; it may need an ADR.
- Prisma stays (ADR-016) on the founder's condition that it doesn't limit the app. If the extension can't
  keep `app.tenant_id` set inside an interactive transaction (ledger posting and its `FOR UPDATE` locks need
  one), stop and ask: that is the point to reconsider Drizzle.
- How CI gets Postgres + PostGIS for these tests (a service container in GitHub Actions?) is the
  plan's choice.
