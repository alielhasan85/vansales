---
name: end-session
description: Close a VanSales work session. Verify, regenerate generated docs, update module and architecture docs and NOW.md in place (delete, don't narrate), triage what wasn't done, run /code-review, then list the changed files and write .commit-msg.txt. Never commits, never migrates.
argument-hint: "[NOW.md row ID, e.g. P0-02]"
disable-model-invocation: true
---

# End a session

Session: **$ARGUMENTS** (if blank, take it from the plan or the NOW.md row worked on).

The founder runs this after testing and reading the changes, best right after `/clear`: everything it
needs is in git, the approved plan and the docs. Read sections, not files.

Run the steps in order and report each one. **Never run `git add`, `git commit`, `git push`, amend,
rebase, or any migration command (ADR-020).** The founder reads the diff and lands it.

## 1. What changed

Run `git status --short` and `git diff HEAD --stat` in parallel. Group the files: `apps/*`,
`packages/*`, `docs/`, `.claude/`, other (untracked included).

**Scope:** if this conversation doesn't show which files the session changed, Grep `~/.claude/plans/`
for the row ID and use that plan's Files section. `docs/hand-checks/<ID>.md` belongs to the session
too. List changed files that aren't part of this deliverable and ask before including them.

## 2. Verify

Run once for the whole change, as parallel calls where they're independent:

- `npm run check` (lint, typecheck, deps:check, tests).
- `npm run test:domain` if `packages/domain` changed (100% branch coverage).
- `npm run api:gen` if a contract changed: the regenerated client belongs in the diff.
- `npm run docs:api` if code changed, then `npm run check:docs` (always): generated files belong in the diff.

A command that doesn't exist yet (before P0-01 / P0-09): say so and skip it. Fix every new error.
Report the results plainly, failures included.

## 3. Docs, in place: delete, don't narrate

Skip a doc the change doesn't affect. For each one it does, Grep for the section and edit it there.

1. **Task file:** move lasting findings first (a spike's chosen printer, measured battery use, sampling
   settings) to an ADR, module doc or architecture doc. Then delete `docs/tasks/<ID>.md`; git keeps it.
   Partly done → keep only the open part.
2. **Module doc:** delete commands that shipped (they are in the API map now). Update Open issues
   (unfixed only). Add or change an invariant only with the founder's yes, and never renumber one.
   Never list functions, files or signatures: that is the generated map.
3. **Architecture docs and ADRs:** if the design changed, edit the architecture doc in place. A changed
   decision is a new ADR (`docs/decisions/_TEMPLATE.md`); mark the old one "Superseded by ADR-0xx".
4. **NOW.md:** delete the finished row (or keep only the open part). Replace the "Last updated" line
   with one line: `<date> · <what closed> · next: <row>`. Never add a history entry.
5. **Hand checks:** ask whether the founder walked `docs/hand-checks/<ID>.md`. Walked → delete it. A
   failed check is fixed in this session or goes through the triage below. Not walked → keep it and
   show it in the hand-off.
6. **Triage what wasn't done:** the plan's "Found, not doing" list plus review findings outside this
   deliverable.
   - **Blocks the current phase:** ask the founder. A yes becomes a NOW.md row (then `/new-task`).
   - **Everything else:** one line in `docs/BACKLOG.md`: `- <what> · <where found> · <date>`.
   - **Never** a new task file without a NOW.md row.
7. **Doc delta:** run `git diff --numstat -- docs .claude CLAUDE.md` and report each file's +/−. A doc
   that grew in a session that closed work gets trimmed before the hand-off.

## 4. Review

Pick the level from the lane (`docs/WORKFLOW.md#lanes`) and always pass it explicitly: with none,
`/code-review` reuses the last level typed. Markdown or config only → no code review; say so.

Fix confirmed findings that are within this deliverable. The rest go through the step 3.6 triage.

## 5. Hand off

1. **Changed files,** grouped as in step 1. Then the founder's steps, in order: the migration command,
   seed, env vars, anything else to run.
2. **Size check:** target < 300 lines of diff, generated files excluded. Larger → say how to split it
   into commits.
3. **Commit message,** as a conventional commit:

   ```
   <type>(<scope>): <what changed, under 72 characters>

   - <change and why>, wrapped at 72 characters
   - Task: <ID> · Verification: <the commands above and their results>
   - Docs: <files changed>

   Co-Authored-By: <the model attribution line from the system prompt>
   ```

   `<scope>` is the module slug's code (`m07`) or the area (`docs`, `db`, `sync`). Write the message
   with the Write tool to `.commit-msg.txt` at the repo root (gitignored), show it in the reply, and
   hand over this command, never `git commit -m`:

   ```powershell
   git commit -F .commit-msg.txt
   ```

   **Why a file:** Windows PowerShell 5.1 drops the double quotes inside an argument and splits the
   message. `-F` reads the file as UTF-8, so quotes and Arabic survive. Use single quotes inside the
   message anyway. **`-F`, never `-m .commit-msg.txt`:** that makes the path itself the message.

4. **Remind:** after the push, check that CI is green.
