# P0-04a — API skeleton: Hono, health, errors, logs, Sentry
Module: — · Phase: P0 · Size: M · Budget: 1 session

## Goal
`apps/api` serves `GET /v1/health` on Hono with Zod-OpenAPI routes, answers every error in one error
model, tags every log line with a `requestId`, and reports crashes to Sentry.

## Scope
In: Hono on Node with `@hono/zod-openapi` (ADR-002, ADR-011); `GET /v1/health` with its Zod schema in
`packages/contracts`; the error model for validation errors and unhandled throws; request-context
middleware creating a `requestId` and a per-request pino logger; pino JSON logs; Sentry for the API
(ADR-015), off when no DSN is set.
Out (explicitly not now): auth, tenant and user in the context, the DB transaction (P0-04c);
`npm run api:gen` and the client (P0-04b); Sentry on web and mobile; deploys; OpenTelemetry.

## Context to load
- docs/ARCHITECTURE.md#stack
- docs/ARCHITECTURE.md#request-path-every-write
- docs/decisions/ADR-002-*
- docs/decisions/ADR-011-*
- docs/decisions/ADR-015-*

## Acceptance criteria
1. (test) Every log line written while handling a request carries that request's `requestId`,
   including the lines written on the error path.
2. (test) A request that fails Zod validation gets 400 in the error model; an unhandled throw gets 500
   in the error model with no stack trace, and is reported to Sentry (mocked).
3. (test) `GET /v1/health` answers 200, and its body matches the route's Zod schema.

## Test plan
- API tests: Vitest calls `app.request()` (no server started), with pino writing to an in-memory
  stream so each test reads the log lines back.
- A test-only route that throws (criteria 1 and 2); the Sentry transport mocked and asserted on.
- Domain, DB, device: none.

## Notes / open questions
- The error model's shape (fields, error codes) is written nowhere yet. Propose it in the plan: every
  client will read it, so it may need an ADR. The domain throws plain `RangeError` (P0-02): decide
  how domain errors map to 4xx.
- Set a request body size limit: `parseAmount` runs `BigInt()` on any digit string before its range
  check, so a huge one costs CPU (P0-02 security review).
- Is `requestId` always made by the server, or taken from an incoming header when the phone sends one?
- Workspace packages export TypeScript source with no build step (ADR-026), so the API needs a
  TypeScript runner or a bundler to start. Choose it in the plan: it is a new dependency (rule 12).
