# P0-04 — API skeleton, contract pipeline & auth
Module: M01 · Phase: P0

## Goal
Hono app with zod-openapi, /v1/health, error model, request context (requestId, tenant, user, device), pino logging, Sentry; Better Auth with organizations; `npm run api:gen` generating client.

## Context to load
- docs/ARCHITECTURE.md (Request path)
- docs/decisions/ADR-002-*
- docs/decisions/ADR-011-*
- docs/decisions/ADR-013-*
- docs/decisions/ADR-024-*
- docs/decisions/ADR-015-*

## Acceptance criteria
1. Web login (cookie) and token login both reach a protected route.
2. Generated client compiles in web and mobile.
3. Every log line has requestId.

## Test plan
Automated tests for every criterion where possible; spikes end with a findings note in this file.
