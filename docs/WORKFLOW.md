# WORKFLOW — how we build with Claude Code without vibe coding

Docs say what must hold and why. Checks say whether it did. Git says what happened.

## The doc system (ADR-021)

1. **One fact, one home.** Before writing a fact, find its home below. If it's already there, link to it.
2. **If the code can say it, generate it.** Function lists, signatures, file paths, endpoints, tables,
   and which invariants have tests are never hand-written.
3. **Open work only.** Docs describe what is true now and what is left. Delete what's done; git is the
   history. Never write session logs, "Done:" lists, "Recently fixed", dated changelogs or copied code.
4. **A rule that matters becomes a check** (type, lint, test, script, CI). Only what can't be checked
   stays as text.
5. **Read sections, not files.** Grep the heading, read that section.

### Where each fact lives

| Fact | Home | Kept current by |
|---|---|---|
| What we do next | `NOW.md`: ID · task · budget · Done when | `/end-session` deletes finished rows |
| Why, roles, phases, "not now" | `PRODUCT.md` | The founder, rarely |
| A decision | `decisions/ADR-xxx.md` | Written once. A change is a new ADR that supersedes it |
| What a module owns and guarantees | `modules/Mxx-*.md`: owns, invariants (`Mxx-In`), commands to build, open issues | Edited in place |
| Cross-module design | `ARCHITECTURE.md`, `architecture/*.md` | Edited in place |
| Which functions exist | `generated/api/<slug>.md`, from each `index.ts` + TSDoc | `npm run docs:api` |
| Which invariants have tests | `generated/invariants.md`, from test names | `npm run docs:api` |
| Endpoints | Generated OpenAPI (ADR-011) | `npm run api:gen` |
| Tables and columns | The Prisma schema | The code |
| An open task | `tasks/<ID>.md` | Deleted when done. Lasting findings move to an ADR or module doc first |
| The founder's manual test | `hand-checks/<ID>.md` | Deleted once walked |
| Found, not doing | `BACKLOG.md`, one line each | `/end-session` |
| What happened | git | — |

### Size limits (checked by `npm run check:docs`)

| File | Max lines |
|---|---|
| `CLAUDE.md` | 150 |
| `NOW.md` | 80 |
| `INDEX.md`, `WORKFLOW.md`, `PRODUCT.md`, `ARCHITECTURE.md`, `architecture/*.md` | 150 |
| `modules/*.md`, `tasks/*.md` | 80 |
| `decisions/*.md`, `.claude/rules/*.md` | 40 |
| `.claude/skills/*/SKILL.md` | 150 |

Over the limit → split by topic or delete stale lines. Raising a limit needs an ADR.

### Where a new rule goes

- Applies in every session → one line in `CLAUDE.md`, within its limit.
- Applies to part of the code → a path rule in `.claude/rules/`. A glob can't see what a file does, so a
  rule that must hold everywhere also keeps its one line in `CLAUDE.md`.
- A multi-step procedure → a skill.
- Can be enforced → a check (lint, script, test, CI), and the text shrinks to one line.

## Lanes

The checks run in every lane. Only the ceremony around them changes.

| Lane | When | Steps | Review |
|---|---|---|---|
| **Quick** | One package, ≤ 3 files, nothing in the high-risk list | Name the files in one line → build → founder tests → `/clear` → `/end-session` | `/code-review low` |
| **Standard** | Everything else | `/start-session <ID>` → approve → `/clear` → build → founder tests → `/clear` → `/end-session <ID>` | `/code-review medium` |
| **High-risk** | Money, ledger, schema/RLS/migrations, auth/devices, sync | Standard | `/code-review high` + `/security-review` |

Markdown or config only: no code review.

## A task, start to finish

1. **`/new-task <idea>`** → checks scope and ADRs, drafts the task file and its NOW.md row. The founder approves.
2. **`/start-session <ID>`** → NOW row → task → listed sections → module doc → API map → plan in plan
   mode → founder approves → hand checks written to `hand-checks/<ID>.md`.
3. **`/clear`, then `implement <plan path>`.** Tests first for logic: red → green → refactor.
4. **The founder tests:** runs any migration Claude handed over, walks the hand checks, reads the diff.
5. **`/clear`, then `/end-session <ID>`** → checks → docs in place → review → `.commit-msg.txt`.
6. **The founder lands it:** `git commit -F .commit-msg.txt`, push, CI green.

**Why `/clear` between steps:** every tool call re-sends the whole conversation. The next step needs
only git, the plan file and the docs.

## Definition of Done

- [ ] Acceptance criteria met: each **test** criterion has a test, each **hand** criterion walked by the founder
- [ ] Domain logic only in `packages/domain`, 100% branch coverage there; invariant tests named with their ID
- [ ] Ledger invariants hold: GL balanced, projections equal a rebuild
- [ ] RLS on every new table; tenant isolation test added
- [ ] Zod contract updated and `npm run api:gen` run; no hand-written request types
- [ ] Every new export has a one-line TSDoc; `npm run docs:api` run, generated files in the diff
- [ ] Arabic RTL + offline + loading/empty/error states checked (UI tasks)
- [ ] Audit entry for every new command
- [ ] No new dependency, pattern or changed decision without an ADR
- [ ] `npm run check` and `npm run check:docs` green
- [ ] Docs edited in place: task file deleted, module doc and NOW row updated
- [ ] Migration command and `.commit-msg.txt` handed to the founder

## Red flags: stop and ask

Touching a second module · changing a posted-record table · adding a dependency · weakening a test ·
anything outside the task's scope · ambiguity in money, credit or stock rules · a plan that needs a
different decision than an ADR made.
