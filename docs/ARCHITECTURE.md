# ARCHITECTURE

## Shape: modular monolith
One API service, one database, clear module boundaries. Can be split later *along module lines* if ever needed;
almost certainly never needed below thousands of vans.

```
 [Expo salesman app] --sync v1 (HTTPS)-->  [API service: Hono on Node]  --> [Postgres (Neon) + PostGIS]
 [Next.js back office] --REST /v1------->        |  pg-boss jobs           [Object storage R2/S3: photos]
                                                 |  transactional outbox
```

## Stack
| Layer | Choice | Why |
|---|---|---|
| Monorepo | npm workspaces, no Turbo for now | The founder's toolchain in every project (ADR-020) |
| Language | TypeScript strict (`noUncheckedIndexedAccess`) | |
| API | **Hono on Node, standalone service** (container on Fly.io/Railway) | Mobile is the main client; needs long sync batches, SSE for live map, background workers. Not tied to Vercel functions (ADR-002) |
| Contract | Zod + `@hono/zod-openapi` → OpenAPI → generated TS client | One source of truth, public API later (ADR-011) |
| Web | Next.js 15 + Tailwind + shadcn/ui on Vercel | Back office only, talks to API like any client |
| Mobile | Expo + dev client (Android first), EAS Build/Update | Background GPS, Bluetooth printer, scanner, offline |
| DB | Postgres on Neon + PostGIS, pooled connections | Branch per PR, PITR (point-in-time restore) |
| Server ORM | Prisma for CRUD + TypedSQL/raw SQL for ledger & reports | Familiar; SQL where it matters (ADR-016) |
| Device DB | expo-sqlite + Drizzle | Offline store (ADR-007) |
| Auth | Better Auth (organizations) | Web cookies + mobile tokens, multi-tenant; an organization is a tenant (ADR-013, ADR-024) |
| Jobs | pg-boss (Postgres queue) + transactional outbox | No extra infrastructure (ADR-012) |
| Files | Cloudflare R2 (S3 API), presigned uploads | Receipts photos, odometer, expenses |
| Maps | MapLibre (web), react-native-maps (mobile) | |
| i18n | Shared JSON keys; next-intl / i18next | Arabic RTL first-class |
| Printing | Receipt → bitmap → ESC/POS over Bluetooth | Correct Arabic on cheap printers |
| Quality | Vitest + coverage-v8, fast-check (property tests), Playwright, Maestro, dependency-cruiser, ESLint (typescript-eslint strict), Prettier | One `npm run check` locally and in CI (ADR-026) |
| Observability | pino JSON logs, Sentry, OpenTelemetry-ready, uptime checks | ADR-015 |

## Repo layout
```
apps/
  api/        Hono server: composes module routers, auth, RLS context, jobs worker
  web/        Next.js back office (no business logic, no DB access)
  mobile/     Expo salesman app (local DB, sync client, printer, GPS)
packages/
  domain/     PURE business rules per module (no I/O). Shared by api + mobile.
  contracts/  Zod schemas + generated OpenAPI + typed client
  db/         Prisma schema, migrations, RLS policies (SQL), seed, test helpers
  ledger/     GL + stock ledger posting engine (uses domain, writes via db)
  sync/       Protocol types, server handlers, client engine
  print/      Receipt templates → bitmap → ESC/POS
  i18n/       ar/en keys
  ui/         Web components (shadcn based)
  config/     tsconfig, eslint, dependency-cruiser, tailwind presets
docs/         Layered docs (see INDEX.md); docs/generated/ is written by `npm run docs:api` only
.claude/      Path rules + session skills (see docs/INDEX.md → Claude Code setup)
```
**Module slug** = the module doc's file name in lowercase (`m07-credit-control`). The same slug names the
module's folder everywhere:
- `apps/api/src/modules/<slug>/`: `routes.ts`, `service.ts`, `repo.ts`, `index.ts` (public API).
- `packages/domain/src/<slug>/`: pure functions + `*.test.ts`; `index.ts` is the public API, one-line TSDoc per export.
- Screens in `apps/web` and `apps/mobile` under the same slug.

## Dependency rules (enforced in CI by dependency-cruiser)
- `domain` imports nothing except other `domain` modules' `index.ts` and `contracts` types.
- `web` and `mobile` never import `db`, `ledger` or `apps/api`.
- A module imports another module only via its `index.ts`.
- Only `repo.ts` files touch Prisma/SQL.

## Request path (every write)
auth → resolve tenant + user + device → open transaction → `SET LOCAL app.tenant_id` (RLS) → validate (Zod) →
domain rule check → ledger posting / writes → outbox event → audit row → commit → jobs consume outbox.

## Environments
local (docker compose: Postgres+PostGIS, MinIO) · preview (Neon branch per PR + preview API) · staging · prod.
Seeded demo tenant in every non-prod environment. Feature flags + typed per-tenant settings (ADR-018).

## Scalability budget (design target 2,500 vans)
- **GPS:** distance/time adaptive sampling (~every 50 m or 60 s), uploaded in batches every 2–5 min. ≈1–3M rows/day
  at target → `gps_point` partitioned by month, BRIN index on time, down-sample after 90 days, archive to storage.
  The only table that may later move to a dedicated store; access only through `M09` repo.
- **Sync:** 2,500 devices × push every few minutes ≈ tens of req/s → 2 small API instances. Stateless, horizontal.
- **DB:** pooled connections (Neon pooler); hot projections (stock on hand, customer balance) are indexed tables
  updated in the same transaction as ledger rows; reports read rollup tables built by jobs, plus read replica when needed.
- **Live map:** start with 15 s polling; move to SSE from the API when needed (not possible on serverless, which is why ADR-002).
- **Tenancy:** shared schema + RLS; a large tenant can be moved to its own database later because every row has `tenant_id`.

## Backups & DR
Neon PITR + nightly logical dump to R2 (off-provider). Restore drill each phase. RPO ≤ 24 h off-provider, minutes on Neon.
