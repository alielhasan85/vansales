# CLAUDE.md — VanSales

Multi-tenant cash van-sales & distribution platform. Tenant #1: Naya Farms (eggs, Lebanon).
Modular monolith: Hono API + Next.js back office + Expo salesman app (Android first), sharing a pure
TypeScript domain package.

## Start here

- **[docs/NOW.md](docs/NOW.md) decides scope.** A row there → work within its budget. In
  [docs/BACKLOG.md](docs/BACKLOG.md) or nowhere → scope creep: ask why now and what drops.
- **Sessions run through skills:** `/new-task <idea>` plans a task · `/start-session <ID>` reads and
  plans, no code · `/end-session <ID>` verifies, updates docs, writes the commit message. The process
  and the doc system: [docs/WORKFLOW.md](docs/WORKFLOW.md).
- **[docs/INDEX.md](docs/INDEX.md) maps every doc and module.** Load only what the task's "Context to
  load" lists. Read sections, not files: grep the heading, read that section. Never open
  `docs/PRODUCT.md` for coding.
- **What exists in code:** search `docs/generated/api/` (generated from each module's `index.ts`)
  before writing a function. Facts the code holds are generated, never hand-written (ADR-021).
- **Decisions:** find the ADR in `docs/decisions/`. Don't re-derive it or reopen it.
- **Path rules load by themselves** from `.claude/rules/` when you read or edit a matching file:
  `domain`, `money`, `ledger`, `db`, `sync`.

## Hard rules

1. **The founder lands code (ADR-020).** Never `git add`, `commit`, `push`, amend or rebase. Write the
   commit message only in `/end-session` or `/new-task`, to `.commit-msg.txt`; the founder runs
   `git commit -F .commit-msg.txt`.
2. **The founder runs migrations (ADR-020).** Write the schema change, show the SQL, hand over the
   command. Never run `prisma migrate`, `db push`, a reset or a destructive script.
3. **npm only (ADR-020).** Never pnpm or yarn.
4. **Plan before code, sized to the risk** (lanes: [WORKFLOW.md](docs/WORKFLOW.md#lanes)). Outside the
   quick lane: no code without a NOW.md row and a task file, a plan in plan mode, and approval.
5. **Business rules live only in `packages/domain`** (pure, no I/O). Routes and components call them (ADR-003).
6. **Ledgers are append-only.** Never UPDATE/DELETE posted rows; corrections are reversing entries (ADR-004, ADR-022).
7. **Every tenant table has `tenant_id`, and every query runs under RLS** (ADR-023).
8. **Money = bigint minor units + currency.** Never `number`, never floats (ADR-009, ADR-025).
9. **IDs = UUIDv7** (ADR-008). **Time = timestamptz UTC + tenant business date** (ADR-010).
10. **Zod → OpenAPI → generated client.** No hand-written request types (ADR-011).
11. **Module boundaries:** import another module only through its `index.ts` (dependency-cruiser fails
    CI otherwise). Every export there has a one-line TSDoc: it is what the next session reads.
12. **No new dependency, pattern or changed decision without an ADR** (or explicit approval in chat,
    recorded as an ADR in the same deliverable).
13. **No `any`, no `@ts-ignore`, no skipped tests, no disabled lint rules.**
14. **Migrations are expand/contract;** never break the oldest supported mobile app version.
15. **Small deliverables:** one module per task, target < 300 lines of diff (generated files excluded).
16. **Test-first for logic; verify before saying done** (`npm run check`). Report results plainly,
    failures included.
17. **Docs change in the same commit, edited in place.** Delete what's done. Never write session logs,
    "Done:" lists, dated changelogs, or copies of code (ADR-021).
18. **Don't start dev servers or builds unless asked.**
19. **Every code file opens with a plain-language `//` comment:** what it does and why, one sentence or
    a short paragraph, with no ADR or task references (ADR-029).

## Commands

Not there yet: `db:seed` (P0-03b), `api:gen` (P0-04b), `docs:api` and `check:docs` (P0-09), `dev`
(no task yet). Toolchain: ADR-026. Windows: run from `D:\nextjs\vansales` (capital `D:`); from a
lowercase `d:\` path Vitest loads twice and every suite fails on `describe`.

```
npm run check          # lint + typecheck + deps:check + test + test:domain: run before saying done
npm run format         # Prettier writes code, JSON and YAML (lint only checks)
npm test               # Vitest (unit + integration)
npm run test:domain    # domain invariants, 100% coverage (branches, lines, functions)
npm run docs:api       # regenerate docs/generated/ (API map + invariant report)
npm run check:docs     # links resolve, size limits, no log sections, generated files fresh
npm run api:gen        # regenerate OpenAPI + typed client
npm run db:seed        # demo tenant "Naya Farms" (local only)
npm run dev            # all apps, only when asked

# The founder only
npx prisma migrate dev --name <name>    # in packages/db
git commit -F .commit-msg.txt
```
