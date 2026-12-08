# ADR-006: Shared-schema multi-tenancy with Postgres RLS from day one
Status: Superseded by ADR-023 · 2026-12-08

**Context:** SaaS is a goal; retrofitting tenancy is the most expensive mistake.

**Decision:** `tenant_id` on every table, RLS policies on all, `SET LOCAL app.tenant_id` per transaction, non-owner app role, isolation tests in CI.

**Consequences:** Defense in depth. Large tenants can be moved out later.
