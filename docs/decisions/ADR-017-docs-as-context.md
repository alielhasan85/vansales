# ADR-017: Layered docs to keep AI context small and precise
Status: Superseded by ADR-021 · 2026-12-08

**Context:** Loading big documents every session wastes tokens and causes drift (vibe coding).

**Decision:** CLAUDE.md + INDEX + STATUS always; everything else loaded only when a task file lists it. Decisions live in ADRs.

**Consequences:** Cheaper sessions, consistent code, decisions don't get re-litigated.
