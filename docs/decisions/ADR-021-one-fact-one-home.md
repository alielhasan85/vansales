# ADR-021: One fact, one home — generated facts and session skills
Status: Accepted · 2026-12-08 · Supersedes ADR-017

**Context:** ADR-017 kept AI sessions small with layered docs. But it left facts the code already holds
(function lists, file paths, module status) to be written by hand, where they drift, and STATUS.md was
an append-only log. Menumize, the founder's other project, showed that drift and file growth are the
real failure modes, and that session skills keep the workflow the same every time.

**Decision:**
- Each kind of fact has exactly one home ([WORKFLOW.md](../WORKFLOW.md#where-each-fact-lives)).
- Facts the code holds are generated, never written: the public API map per module and the
  invariant-test report (`npm run docs:api`), endpoints (OpenAPI, ADR-011), tables (Prisma schema).
  CI fails if a generated file is stale.
- Every export from a module's `index.ts` has a one-line TSDoc; the generator fails without it.
- Invariants carry IDs (`M07-I1`) shared by the module doc and the test name.
- Docs hold current state and open work only, edited in place; git is the history. NOW.md replaces STATUS.md.
- Sessions run through `/new-task`, `/start-session`, `/end-session`. Area rules load by path from `.claude/rules/`.
- Size limits per doc, checked by `npm run check:docs`.
- Still true from ADR-017: CLAUDE.md, INDEX and NOW load always; everything else only when a task lists it.

**Rejected:**
- Hand-written references listing files and functions (Menumize's style): they drift silently.
- TypeDoc or API Extractor: a new dependency for what a small script on the TypeScript compiler does.
- An append-only status log: it grows every session and is history git already holds.

**Consequences:** Every export needs a one-line TSDoc. The docs tooling task (P0-09) must land before
module code. Module docs shrink as code ships: built commands leave them for the API map.
