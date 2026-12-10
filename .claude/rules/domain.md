---
paths:
  - "packages/domain/**"
---

# Domain package (ADR-003)

**The same function decides on the offline phone and on the server,** so it must give the same answer
in both places.

- **Pure, no I/O:** no DB, network, files, env, logging, `Date.now()` or `Math.random()`. Time, IDs,
  settings and current state come in as arguments.
- **Imports:** other domain modules only through their `index.ts`, plus `contracts` types. Never `db`,
  `ledger` or `apps/*`.
- **Feature flags** are checked in services, never here (ADR-018).
- **Reuse first:** search `docs/generated/api/` before writing a function. A near-duplicate needs a
  reason in the plan.
- **Every export from `index.ts` has a one-line TSDoc.** `npm run docs:api` fails without it, and it is
  what the next session reads.
- **Tests:** 100% coverage, branches included (`npm run test:domain`): an untested file fails. An
  invariant from the module doc is a test named with its ID: `it('M07-I1: …')`. Property tests
  (fast-check) for money and ledger rules.

Docs: the module doc `docs/modules/<Mxx>-*.md` · `docs/ARCHITECTURE.md#repo-layout`
