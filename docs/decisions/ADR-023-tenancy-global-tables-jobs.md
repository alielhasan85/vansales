# ADR-023: Shared-schema tenancy with RLS; a closed list of global tables; no BYPASSRLS
Status: Accepted · 2026-12-08 · Supersedes ADR-006

**Context:** ADR-006 put `tenant_id` and RLS on every table. But users, sessions, tenants and plans can't
carry one `tenant_id`, and jobs that find work across tenants can't run as a role bound to one tenant.

**Decision:**
- Kept from ADR-006: shared schema; `tenant_id` and an RLS policy on every tenant table;
  `SET LOCAL app.tenant_id` per transaction; the app runs as a non-owner role; isolation tests in CI.
- **Global tables, the complete list:** `tenant` (the app role sees only `id = app.tenant_id`), `user`,
  `session`, `account`, `verification` (Better Auth core, ADR-024), `plan`, `permission` (the key
  catalogue). Prisma's migration table is owner-only. A new global table needs an ADR.
- `membership` stays a tenant table. Its policy also allows `user_id = app.user_id`, so login can list a
  user's tenants. Only M01 queries the auth tables.
- **No runtime role has BYPASSRLS.** Cross-tenant jobs run as a scheduler role that may only call
  owner-defined `SECURITY DEFINER` functions returning tenant ids (tenants with due work, outbox rows to
  claim). Each tenant's work then runs as the app role under its `app.tenant_id`.

**Rejected:**
- A BYPASSRLS job role: one bug in a job reads or writes every tenant.
- One database login per tenant: connection pools multiply with tenants and onboarding needs DDL.

**Consequences:** Tenant isolation holds for jobs too. A job that needs a new cross-tenant lookup gets a
new owner-defined function, reviewed like a migration. Details: [security.md](../architecture/security.md#tenancy).
