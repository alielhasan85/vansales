# NOW — what we do next

> **Open work only.** A finished row is deleted and git keeps it. Deferred: [BACKLOG.md](BACKLOG.md).
> Why and phases: [PRODUCT.md](PRODUCT.md) (planning only). How a row is worked: [WORKFLOW.md](WORKFLOW.md).

**Last updated:** 2026-12-10 · review vs mature apps: open issues in module docs, phases split into releases, P0-09 parked · next: P0-01

**Phase:** P0 — Foundations & risk spikes. **Exit:** every row in "In order" and "In parallel" is gone, and
the three risks are closed with their findings recorded in ADRs.
**Open risks:** Arabic printing on the target printer · 10-hour background GPS battery on the target
Android · offline sync round trip.

Budgets are in sessions and are first estimates. A plan that outgrows its budget comes back to the
founder to cut scope or extend it; it never splits silently.

## Founder actions (any time)

- Choose and buy the Bluetooth receipt printer and the target Android phone (P0-06, P0-07 need them).
- Run `/new-task` for the design track in [BACKLOG.md](BACKLOG.md) (prototype + ride-along day), alongside P0.

## In order

| # | Task | Budget | Done when |
|---|---|---|---|
| P0-01 | [Monorepo scaffold & tooling](tasks/P0-01-monorepo-scaffold.md) (npm workspaces) | 1 | `npm ci && npm run check` passes on a clean clone; a web → db import fails `deps:check`; CI runs on every PR |
| P0-02 | [Core libs](tasks/P0-02-core-libs.md): money, ids, time | 1 | Allocation never loses a minor unit; mixed currencies without fx throw; 23:30 UTC is the next Beirut day in winter and summer |
| P0-03a | [DB roles & Better Auth tables under RLS](tasks/P0-03a-db-roles-auth-tables.md) | 1 | Under tenant A, B's `tenant`/`membership`/`invitation` rows are invisible and unwritable; the app role owns nothing and has no BYPASSRLS |
| P0-03b | [M01 tables, isolation test & seed](tasks/P0-03b-m01-tables-isolation.md) | 1 | Tenant A can't read or write B on every tenant table; app role can't UPDATE/DELETE `audit_log`; seed creates Naya Farms and re-runs safely |
| P0-04a | [API skeleton](tasks/P0-04a-api-skeleton.md): Hono, health, errors, logs, Sentry | 1 | Every log line has `requestId`; bad input → 400 and a throw → 500 in the error model; health matches its schema |
| P0-04b | [Contract pipeline](tasks/P0-04b-contract-pipeline.md): OpenAPI and the typed client | 1 | A fresh `npm run api:gen` equals the committed output; the client typechecks in web and mobile |
| P0-04c | [Auth: web and mobile login](tasks/P0-04c-auth-login.md) on the M01 tables | 1 | Cookie and token login reach `GET /v1/me`; a non-member gets 403 (M01-I1); log lines carry `tenantId` and `userId` |
| P0-05a | [Ledger tables & posting](tasks/P0-05a-ledger-tables-posting.md) | 1 | A posting succeeds iff it balances; UPDATE/DELETE on posted rows fails in the DB; a reversal nets to zero |
| P0-05b | [Ledger projections & rebuild](tasks/P0-05b-ledger-projections.md) | 1 | Rebuild equals the projections after random postings; a failed posting changes no projection; concurrent postings serialize |
| P0-08 | [SPIKE: offline push/pull round trip](tasks/P0-08-spike-sync.md) | 1 | Duplicate and out-of-order pushes are idempotent; a recorded session replays to identical server state; a late-committing row is still pulled |

## In parallel: hardware spikes (start when the hardware arrives)

| # | Task | Budget | Done when |
|---|---|---|---|
| P0-06 | [SPIKE: Arabic receipt on the real Bluetooth printer](tasks/P0-06-spike-print.md) | 1 | Arabic prints shaped and right-aligned in < 5 s; reconnect after sleep works; printer model + library recorded in an ADR |
| P0-07 | [SPIKE: 10-hour background GPS on the target Android](tasks/P0-07-spike-gps.md) | 1 + real days | Tracking survives screen-off for a full working day; battery use and sampling settings recorded in an ADR |

## Parked until P1's first cash sale works

Docs tooling pays off once there is code to map. Until then sessions search the code, and `/end-session`
skips the commands that don't exist yet.

| # | Task | Budget | Done when |
|---|---|---|---|
| P0-09 | [Docs tooling](tasks/P0-09-docs-tooling.md): API map, invariant report, docs check | 1 | `npm run docs:api` and `npm run check:docs` run in CI and fail on drift |
