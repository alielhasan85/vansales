# P0-03 — DB, tenancy & RLS
Module: M01 · Phase: P0

## Goal
Prisma + Neon/local Postgres+PostGIS, base tables (tenant, user, membership, role, permission, device, audit_log), RLS policies in SQL, Prisma extension setting app.tenant_id, non-owner app role.

## Context to load
- docs/architecture/security.md (Tenancy)
- docs/architecture/data.md
- docs/modules/M01-tenancy-devices.md
- docs/decisions/ADR-023-*
- docs/decisions/ADR-024-*

## Acceptance criteria
1. Isolation test: tenant A cannot read/write tenant B rows for every table.
2. App role cannot UPDATE/DELETE audit_log.
3. Seed creates demo tenant 'Naya Farms'.

## Test plan
Automated tests for every criterion where possible; spikes end with a findings note in this file.
