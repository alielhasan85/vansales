---
paths:
  - "packages/db/**"
  - "**/repo.ts"
  - "**/*.sql"
---

# Database (ADR-016, ADR-020, ADR-022, ADR-023)

- **The founder runs every migration.** Write the Prisma schema change, show the SQL to review, and hand
  over `npx prisma migrate dev --name <name>` (in `packages/db`). Never run `prisma migrate`,
  `db push`, `migrate reset` or a destructive script. `npx prisma validate` and `npx prisma generate`
  are safe.
- **Every tenant table:** `tenant_id uuid not null`, RLS enabled with the tenant policy, and an isolation
  test (tenant A can't read or write tenant B). Global tables are a closed list (ADR-023); a new one
  needs an ADR. No runtime role has BYPASSRLS.
- **Document headers** are UPDATEd only on their lifecycle columns, guarded by a transition trigger (ADR-022).
- **Columns and naming:** `docs/architecture/data.md`. IDs UUIDv7, money bigint + currency, time
  timestamptz + `business_date`.
- **Migrations are expand → backfill → contract** across releases. Never edit a merged migration. Never
  break the oldest supported mobile app.
- **RLS policies and triggers** live in versioned SQL under `packages/db/sql/`.
- **Only `repo.ts` files touch Prisma or SQL.** Locking, aggregates and reports use TypedSQL or raw SQL there.
- **No hard deletes** of anything a document references: `archived_at`.

Docs: `docs/architecture/data.md` · `docs/architecture/security.md#tenancy` · ADR-016 · ADR-022 · ADR-023
