# ADR-011: Contract-first API: Zod → OpenAPI → generated client, versioned /v1
Status: Accepted

**Context:** Two clients now, public SaaS API later; hand-written types drift.

**Decision:** `@hono/zod-openapi` routes; `npm run api:gen` emits OpenAPI + typed client used by web and mobile; breaking change = new version.

**Rejected:**
- Hand-written request types: they drift from the real contract.

**Consequences:** Public API comes almost free; contract tests catch drift.
