# P0-04c — Auth: web and mobile login on the M01 tables
Module: M01 · Phase: P0 · Size: M · Budget: 1 session

## Goal
Better Auth runs in `apps/api` on the P0-03a tables: web logs in with a cookie, mobile with a token,
and a protected `GET /v1/me` runs inside the tenant transaction.

## Scope
In:
- Better Auth with the organization plugin, mapped onto `tenant`, `membership` and `invitation`
  (ADR-024). It creates no tables of its own.
- Web: httpOnly cookie session. Mobile: short-lived access token and rotating refresh token, server
  side only (security.md#auth).
- Request context: resolve the user, then the active tenant, and check membership (M01-I1); the route
  runs in P0-03a's transaction with `app.tenant_id` and `app.user_id`; log lines gain `tenantId` and
  `userId`.
- `GET /v1/me` (the user and the active tenant), its schema in `packages/contracts`, `npm run api:gen`
  re-run.
Out (explicitly not now): device binding and `deviceId` in the context (M01-I2); invitations and role
assignment (M01 commands); permission checks by key; login screens; SecureStore on the phone.

## Context to load
- docs/architecture/security.md#auth
- docs/ARCHITECTURE.md#request-path-every-write
- docs/modules/M01-tenancy-devices.md
- docs/decisions/ADR-013-*
- docs/decisions/ADR-023-*
- docs/decisions/ADR-024-*

## Acceptance criteria
1. (test) A cookie login and a token login each reach `GET /v1/me` with 200; a request with no
   credentials gets 401.
2. (test, **M01-I1**) A user who is a member of tenant A only gets 403 when acting in tenant B.
3. (test) The log lines of an authenticated request carry `tenantId` and `userId` next to `requestId`.

## Test plan
- Integration (API + DB + RLS): Vitest calls `app.request()` against the docker compose DB as the app
  role; sign-up and sign-in go through Better Auth's endpoints to get a cookie and a token; two tenants
  from P0-03b's helpers. The criterion 2 test is named `M01-I1: …`.
- Log lines read back from an in-memory pino stream (criterion 3).
- Domain, device: none.

## Notes / open questions
- High-risk lane (auth): `/code-review high` + `/security-review`.
- How a request names its active tenant: Better Auth's active organization on the session, or a
  header per request? Decide in the plan.
- Which Better Auth plugin gives the mobile access and refresh tokens (bearer, JWT, Expo)? A plugin
  beyond ADR-013 and ADR-024 needs an ADR.
