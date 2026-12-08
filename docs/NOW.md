# NOW — what we do next

> **Open work only.** A finished row is deleted and git keeps it. Deferred: [BACKLOG.md](BACKLOG.md).
> Why and phases: [PRODUCT.md](PRODUCT.md) (planning only). How a row is worked: [WORKFLOW.md](WORKFLOW.md).

**Last updated:** 2026-12-08 · DOCS-1 closed (ADR-022 to ADR-025) · next: DOCS-2

**Phase:** P0 — Foundations & risk spikes. **Exit:** every row below is gone, and the three risks are
closed with their findings recorded in ADRs.
**Open risks:** Arabic printing on the target printer · 10-hour background GPS battery on the target
Android · offline sync round trip.

Budgets are in sessions and are first estimates. A plan that outgrows its budget comes back to the
founder to cut scope or extend it; it never splits silently.

## Founder actions (any time)

- Choose and buy the Bluetooth receipt printer and the target Android phone (P0-06, P0-07 need them).

## In order

| # | Task | Budget | Done when |
|---|---|---|---|
| DOCS-2 | [P0 task hygiene](tasks/DOCS-2-p0-task-hygiene.md): tasks rewritten to the template, oversize tasks split | 1 | Every P0 task follows `_TEMPLATE.md` and fits its budget; this table matches |
| P0-01 | [Monorepo scaffold & tooling](tasks/P0-01-monorepo-scaffold.md) (npm workspaces) | 1 | `npm ci && npm run check` passes on a clean clone; a web → db import fails `deps:check`; CI runs on every PR |
| P0-09 | [Docs tooling](tasks/P0-09-docs-tooling.md): API map, invariant report, docs check | 1 | `npm run docs:api` and `npm run check:docs` run in CI and fail on drift |
| P0-02 | [Core libs](tasks/P0-02-core-libs.md): money, ids, time | 1 | Allocation never loses a minor unit; mixed currencies without fx throw; Beirut business date is correct |
| P0-03 | [DB, tenancy & RLS](tasks/P0-03-db-tenancy-rls.md) | 2* | Tenant A can't read or write tenant B on any table; app role can't UPDATE/DELETE `audit_log`; seed creates Naya Farms |
| P0-04 | [API skeleton, contract pipeline & auth](tasks/P0-04-api-skeleton-auth.md) | 3* | Cookie and token login reach a protected route; generated client compiles in web and mobile; every log line has `requestId` |
| P0-05 | [Ledger core](tasks/P0-05-ledger-core.md) | 2* | Unbalanced journal rejected; UPDATE on a posted line fails in the DB; rebuild reproduces projections after random postings |
| P0-08 | [SPIKE: offline push/pull round trip](tasks/P0-08-spike-sync.md) | 1 | Duplicate and out-of-order pushes are idempotent; a recorded session replays to identical server state |

\* Over the size rule. DOCS-2 splits them and re-budgets.

## In parallel: hardware spikes (start when the hardware arrives)

| # | Task | Budget | Done when |
|---|---|---|---|
| P0-06 | [SPIKE: Arabic receipt on the real Bluetooth printer](tasks/P0-06-spike-print.md) | 1 | Arabic prints shaped and right-aligned in < 5 s; reconnect after sleep works; printer model + library recorded in an ADR |
| P0-07 | [SPIKE: 10-hour background GPS on the target Android](tasks/P0-07-spike-gps.md) | 1 + real days | Tracking survives screen-off for a full working day; battery use and sampling settings recorded in an ADR |
