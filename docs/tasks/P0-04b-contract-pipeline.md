# P0-04b — Contract pipeline: OpenAPI and the typed client
Module: — · Phase: P0 · Size: S · Budget: 1 session

## Goal
`npm run api:gen` writes the OpenAPI document and a typed client into `packages/contracts`, web and
mobile compile against it, and CI fails when the committed output is stale.

## Scope
In: `npm run api:gen` emitting OpenAPI from the `@hono/zod-openapi` routes plus a typed client, both
committed in `packages/contracts`; a CI step that fails on a stale output; `apps/web` and `apps/mobile`
importing the client.
Out (explicitly not now): routes beyond `GET /v1/health`; auth on the client (P0-04c); publishing the
API or its docs.

## Context to load
- docs/ARCHITECTURE.md#repo-layout
- docs/decisions/ADR-011-*

## Acceptance criteria
1. (test) A fresh `npm run api:gen` produces exactly the committed OpenAPI document and client.
2. (test) The client typechecks in `apps/web` and `apps/mobile`, and the `GET /v1/health` call is
   typed from the contract: reading a field the schema lacks fails `npm run typecheck`.

## Test plan
- Staleness: a test (or CI step) runs `api:gen` into a temp folder and diffs it with the committed
  files (criterion 1).
- Types: Vitest type tests (`expectTypeOf`) in web and mobile on the health response (criterion 2).
- Domain, DB, device: none.

## Notes / open questions
- ADR-011 names no client generator. Choosing one (or a small script on the OpenAPI document) is a new
  dependency or pattern: write that ADR in this task, before code (CLAUDE.md rule 12).
