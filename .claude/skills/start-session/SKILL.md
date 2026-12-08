---
name: start-session
description: Open a VanSales work session. Takes a NOW.md row ID, reads its task file, the sections it lists, the module doc and the generated API map, then plans in plan mode before any code, within the row's budget.
argument-hint: "[NOW.md row ID, e.g. P0-02 or DOCS-1]"
disable-model-invocation: true
---

# Start a session

Session requested: **$ARGUMENTS**

Run these steps in order. Read docs before code. Write no code in this skill: it ends at an approved
plan. The rules behind it: `docs/WORKFLOW.md`.

**Read sections, not files.** Grep a doc's headings, then Read with `offset`/`limit`. Budget: about
10–15k tokens of reading before the plan. Never open `docs/PRODUCT.md` unless the task lists it.

**Quick lane** (`docs/WORKFLOW.md#lanes`): if the change fits it, say so, skip steps 2–3, and give a
3-line plan in chat (files, test, check command) instead of plan mode.

## 1. Pick: is it in NOW.md?

- **Row ID:** Grep `docs/NOW.md` for `^\| \*{0,2}<ID>\*{0,2} \|`. Found → note its **budget** and
  **Done when**.
- **No argument:** Read the "In order" table of NOW.md. Propose the first row, quote its budget, and ask
  the founder to confirm.
- **Free text:** Grep NOW.md and `docs/BACKLOG.md` for the topic. In BACKLOG or nowhere → stop. Say
  which, ask why now and what drops, and offer `/new-task`.

## 2. Spec: the task file

Read `docs/tasks/<ID>.md` in full (it is ≤ 80 lines). Its acceptance criteria become the plan's. No
task file outside the quick lane → stop and offer `/new-task`.

## 3. Context: only what the task lists

- **Each "Context to load" entry:** a `doc#heading` → Grep the heading, read that section only.
- **The module doc** (`docs/modules/<Mxx>-*.md`): Owns, Invariants, Commands to build, Open issues.
- **ADRs:** only those listed. Don't reopen a decision an ADR made. If the plan needs a different one,
  say so under Decisions; the founder decides, and a yes becomes a new ADR in this deliverable.
- **The API map:** Grep `docs/generated/api/` for the module and every module the plan will call. This
  is how you know what already exists. Before P0-09 has run, the folder doesn't exist: say so, and Grep
  the `index.ts` files instead.

Open source files only for what the plan changes or reuses.

## 4. Working tree

Run `git status --short` and `git branch --show-current` in parallel. Flag uncommitted changes: they
belong to another deliverable unless the founder says otherwise. Not a git repo yet → say so.

## 5. Plan

If plan mode isn't on, enter it (EnterPlanMode).

**Don't launch Explore or Plan agents.** The docs and the API map are the exploration, and each agent
starts cold. Use one Explore agent only if the API map is missing or wrong; say so in the plan, so it
is fixed in this deliverable.

Write the plan under these headings. A heading that doesn't apply gets one line: "none".

1. **Context:** the problem, the NOW.md row, the intended outcome.
2. **Files:** to create or change, with representative paths for repeated patterns.
3. **Reuse:** the existing exports this plan calls, from the API map (`name — file`). A new export that
   resembles an existing one says why it can't be reused.
4. **Schema & migration:** tables, RLS policy, the SQL to review, and the exact command for the founder
   (`npx prisma migrate dev --name <name>` in `packages/db`). Claude never runs it (ADR-020).
5. **Acceptance criteria:** the task's, numbered, each marked
   - **test:** logic (money, credit, stock, ledger, permissions, time, sync). A Vitest test proves it;
     an invariant's test is named with its ID (`M07-I1`).
   - **hand:** what a person must see (Arabic/RTL, a printed receipt, a real phone, a flow), written as
     setup → action → expected result.
6. **Tests first:** the failing test for each **test** criterion, or why there is none.
7. **Verification:** the exact commands: `npm run check`; `npm run test:domain` if `packages/domain`
   changes; `npm run docs:api` if an `index.ts` changes; `npm run api:gen` if a contract changes.
8. **Docs:** which module doc, architecture doc, ADR and NOW.md lines change.
9. **Size & budget:** files and estimated diff lines against < 300 lines and the row's budget. Over
   either → AskUserQuestion: cut scope, or extend the budget (the founder names any new rows). Never
   split silently.
10. **Decisions:** anything that changes an ADR or adds a dependency or pattern. The founder decides.
11. **Found, not doing:** each issue the reading surfaced that this plan won't fix, one line.
    `/end-session` files them; nothing is filed now.

## 6. Approve

Use AskUserQuestion only for decisions that are genuinely the founder's. Then call ExitPlanMode. Write
no code until the plan is approved.

## 7. Hand checks: one file per task

If the plan has **hand** criteria, write them to `docs/hand-checks/<ID>.md` once it is approved:

```markdown
# <ID> — check by hand

**Run:** <command> · open <screen or URL> · <device / printer> · <locale: EN, then AR> · <test data>
**Found a problem?** Tell Claude in the session.

1. **<what it proves> (criterion n).** <setup>.
   - <action> → <expected result>
```

Number the checks in the order the founder will walk them, in plain words: what to tap, what they
should see, the exact text of labels and messages. No code identifiers unless the founder must type
them. The build keeps this file current; `/end-session` deletes it once walked.

Then show the hand checks in full and tell the founder: "Hand checks: `docs/hand-checks/<ID>.md`.
Plan saved at `<plan path>`. To build with a lean context: `/clear`, then `implement <plan path>`.
When you've tested: `/clear`, then `/end-session <ID>`."
