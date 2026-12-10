# Data conventions

- **IDs:** UUIDv7 for every row (sortable, offline-generatable). Human numbers are separate columns.
- **Money:** `bigint` minor units + `char(3)` currency. LBP amounts are large → bigint mandatory. Rounding rules and
  allocation (splitting totals across lines) only in `domain/money`. Base-currency amount stored alongside.
  JSON and device SQLite carry it as a decimal-integer string ([ADR-025](../decisions/ADR-025-money-on-the-wire.md)).
  Fx conversion rounds half away from zero; LBP has 0 minor units ([ADR-027](../decisions/ADR-027-fx-rounding-and-currency-digits.md));
  a rate's format: [ADR-028](../decisions/ADR-028-fx-rate-format.md).
- **Quantities:** integer count of the product's own stock unit; each pack size is its own product with its own
  stock (a 6-egg pack and a 30-egg tray are two products).
- **Time:** `timestamptz` (UTC). `business_date date` computed with tenant timezone (Asia/Beirut for Naya).
  A work day belongs to a business date, not to midnight UTC. `domain/time` computes it with `Intl` and the
  tenant's IANA zone, never the host zone.
- **Naming:** snake_case tables/columns in DB (Prisma `@@map`), camelCase in TS.
- **Standard columns:** `id, tenant_id, created_at, created_by, updated_at, change_xid` (master data;
  `change_xid` is the [pull cursor](sync.md#endpoints)).
  Documents add `number, currency, fx_rate, business_date, device_id` and the lifecycle columns `status, voided_at,
  voided_by, void_reason, locked_at`: the only ones the app role may UPDATE ([ADR-022](../decisions/ADR-022-document-lifecycle-columns.md)).
- **No hard deletes** for anything referenced by documents: `archived_at`.
- **Migrations:** Prisma migrate, reviewed SQL; expand → backfill → contract across releases; never edit a merged
  migration; RLS policies and triggers in versioned SQL files under `packages/db/sql/`.
- **GPS:** `gps_point` partitioned by month, BRIN(recorded_at), (van_id, recorded_at) index, retention job.
- **Reporting:** rollup tables (`daily_van_summary`, `daily_customer_summary`) built by jobs from ledgers.
