# ADR-029: Every code file opens with a plain-language header comment
Status: Accepted · 2026-12-10

**Context:** The founder reads every change before landing it (ADR-020). TSDoc describes each export
and inline comments cite ADRs, but nothing says in plain words what a file is for, so a reader has to
chase references to find out.

**Decision:**
- Every source and test file opens with a `//` comment, one sentence or a short paragraph: what the
  file does and why it exists, in plain language someone outside the code can follow.
- No ADR numbers, task IDs or other references in it. TSDoc and inline comments below it keep citing
  ADRs as before.
- `//`, not `/** */`, so it isn't read as the TSDoc of the first declaration.
- Test fixtures and generated files are exempt. An existing file without one gets it the next time a
  task edits it.

**Rejected:**
- A README per folder: it drifts from the files it describes and isn't on screen while reading code.
- The module doc only (`docs/modules/`): it explains a module, not why a single file exists.

**Consequences:** One more paragraph per new file, kept true when the file's purpose changes. The
`packages/domain` files have theirs now. The config files (ESLint, Vitest, the dependency-rules test)
get theirs when next edited.
