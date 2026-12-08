# ADR-020: npm workspaces; the founder lands code and runs migrations
Status: Accepted · 2026-12-08

**Context:** The founder uses npm in every project and reviews every change before it lands. The first
ARCHITECTURE.md said "Turborepo + pnpm, same toolchain as Menumize" (the founder's other SaaS), but
Menumize runs on npm workspaces. Windows PowerShell 5.1, which the founder commits from, breaks
`git commit -m` when the message holds quotes.

**Decision:**
- npm workspaces. No pnpm or yarn. No Turbo for now.
- The founder runs every DB migration. Claude writes the schema change and the SQL to review, and hands
  over the exact command (`npx prisma migrate dev --name <name>` in `packages/db`).
- The founder commits and pushes. Claude writes the message to `.commit-msg.txt` (gitignored) in
  `/end-session` or `/new-task`, and hands over `git commit -F .commit-msg.txt`.

**Rejected:**
- pnpm: the founder doesn't use it; one toolchain across projects matters more than its disk savings.
- Turbo now: one more tool before there is anything worth caching. Add it with an ADR if builds get slow.
- Claude commits or migrates: nothing would land without a human reading the diff or the SQL.

**Consequences:** Every session ends with a hand-off, not a commit. It costs a minute per task, and
nothing lands unread.
