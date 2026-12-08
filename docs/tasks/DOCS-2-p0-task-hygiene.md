# DOCS-2 — P0 task hygiene
Module: — (docs only) · Phase: P0 · Size: S · Budget: 1 session

## Goal
Every P0 task follows `tasks/_TEMPLATE.md` and fits one budget, so `/start-session` gets a real spec.

## Scope
In: `docs/tasks/P0-*.md`, the NOW.md rows, ADR "Rejected" lines.
Out (explicitly not now): design changes (that is DOCS-1); new tasks beyond splits.

## Context to load
- docs/tasks/_TEMPLATE.md
- docs/NOW.md
- docs/WORKFLOW.md#lanes
- docs/decisions/ADR-024-* (auth/DB order)

## Acceptance criteria
1. (doc) P0-01 to P0-08 each have Size, Budget, Scope In/Out, criteria marked test or hand, and a real
   test plan instead of the shared boilerplate line.
2. (doc) P0-03, P0-04 and P0-05 are split so each piece targets < 300 lines of diff. P0-04 alone
   holds Hono, OpenAPI, the error model, request context, pino, Sentry, Better Auth and codegen. New IDs
   go in NOW.md with budgets; the old rows go.
3. (doc) The auth/DB task order follows ADR-024. P0-03's Goal no longer lists hand-made auth tables:
   `tenant`, `user` and `membership` come from Better Auth's generated schema.
4. (doc) P0-02 criterion 3 is exact: 23:30 UTC is always the next local day in Asia/Beirut (UTC+2/+3),
   so drop "where applicable".
5. (doc) ADR-001 to ADR-019 each get a "Rejected" line, taken from the founder's claude.ai discussions.
   Ask the founder; never invent which alternatives were considered.
6. (doc) ADR-002, ADR-013 and ADR-016 mention ChickTrack or Menumize: one line says what each is, or the mention goes.

## Test plan
Docs only: `npm run check:docs` once P0-09 exists; until then the founder reads the diff.
