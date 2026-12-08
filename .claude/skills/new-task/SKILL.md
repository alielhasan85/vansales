---
name: new-task
description: Turn an idea, or a BACKLOG line, into a VanSales task file from the template plus its NOW.md row. Planning only: checks scope, ADRs, the module doc and the API map, sizes the task, and asks before writing. No code.
argument-hint: "[the idea in a few words, or a BACKLOG line]"
disable-model-invocation: true
---

# New task

Idea: **$ARGUMENTS**

This skill writes docs only, never code. Read sections, not files: Grep the heading, then Read with
`offset`/`limit`.

## 1. Is it already somewhere?

- Grep `docs/NOW.md`, `docs/BACKLOG.md` and `docs/tasks/` for the topic. Already a row or a task →
  point to it and stop.
- In BACKLOG → ask why now and what drops. NOW.md is a queue, not a wish list.
- Grep the "Deliberately NOT now" section of `docs/PRODUCT.md` (the only part this skill reads). Listed
  there → stop and say so.

## 2. Where does it belong?

- **Module:** find it in the Modules table of `docs/INDEX.md`, then read the module doc's Owns,
  Invariants, Commands to build and Open issues. More than one module → it's more than one task (a red
  flag; the founder decides).
- **Phase:** the module doc's phase against NOW.md's current phase. A later phase → BACKLOG, unless the
  founder says otherwise.
- **Decisions:** Grep the titles in `docs/decisions/` for the topic and read only the matching ADRs. A
  task that contradicts one → stop: it needs a new ADR first, and the founder decides.
- **Already built?** Grep `docs/generated/api/` for similar names (once P0-09 has run).

## 3. Size it

One module, < 300 lines of diff, ≤ 2 sessions. Bigger → propose the split as separate tasks with their
own IDs. Never 1a/1b.

## 4. Draft

Fill `docs/tasks/_TEMPLATE.md`:

- **ID:** `<Phase>-<nn>`, the next number after the highest ever used. Check
  `git log --all --name-only --format= -- docs/tasks` too, because finished task files are deleted.
  IDs are never reused.
- **Context to load:** sections (`doc#heading`), only the ones the work needs. Don't list the API map.
- **Acceptance criteria:** Given/When/Then, each marked **test** or **hand**. An invariant criterion
  uses its ID (`M07-I1`). A new invariant gets the next free ID in its module doc.
- **NOW.md row:** `| <ID> | [<title>](tasks/<file>.md) | <budget> | <Done when, one line> |`.

Show the draft and the row to the founder. Use AskUserQuestion for the open choices: where the row sits
in NOW.md, the budget, anything in scope that is unclear. Write nothing before a yes.

## 5. Write

- `docs/tasks/<ID>-<slug>.md` and the NOW.md row in the agreed place.
- A new entity or command → add it to the module doc's Owns or Commands to build.
- A new decision → a draft ADR from `docs/decisions/_TEMPLATE.md`, Status: Proposed.

Then write `.commit-msg.txt` for these docs (`docs(<scope>): plan <ID> — <title>`, the same format as
`/end-session` step 5.3, with the Co-Authored-By line from the system prompt). Show it, and hand over
`git commit -F .commit-msg.txt`. Never commit.
