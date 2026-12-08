# ADR-018: Typed per-tenant settings and feature flags
Status: Accepted

**Context:** SaaS tenants differ (VAT, credit rules, receipt layout, modules enabled).

**Decision:** `tenant_setting` validated by Zod schema with defaults; flags checked in services, never in domain.

**Consequences:** New tenant behaviours are configuration, not forks.
