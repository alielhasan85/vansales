# P0-01 — Monorepo scaffold & tooling
Module: — · Phase: P0 · Size: M · Budget: 1 session

## Goal
npm workspaces with every app and package from the repo layout, strict TypeScript, lint, tests and
dependency rules behind one `npm run check`, which CI runs on every PR.

## Scope
In: root `package.json` with npm workspaces (ADR-020); `apps/api`, `apps/web`, `apps/mobile` and each
`packages/*` folder from the repo layout, each with its `package.json` and `tsconfig.json`;
`packages/config` with the shared tsconfig (`strict`, `noUncheckedIndexedAccess`), ESLint, Prettier and
the dependency-cruiser rules; Vitest at the root; root scripts `lint`, `typecheck`, `deps:check`,
`test`, `test:domain` (100% branch coverage) and `check`; a GitHub Actions workflow running
`npm ci && npm run check`.
Out (explicitly not now): Turbo (ADR-020); any screen, route or table; `docs:api` and `check:docs`
(P0-09).

## Context to load
- docs/ARCHITECTURE.md#repo-layout
- docs/ARCHITECTURE.md#dependency-rules-enforced-in-ci-by-dependency-cruiser
- docs/ARCHITECTURE.md#stack
- docs/decisions/ADR-020-*

## Acceptance criteria
1. (hand) Fresh clone → `npm ci && npm run check` → exits 0.
2. (test) Given a fixture file in `apps/web` that imports `packages/db`, when `npm run deps:check`
   runs, then it exits non-zero and names the broken rule; the real tree passes.
3. (hand) Open a PR → CI runs `npm run check` and goes green. Push a type error to it → CI goes red.

## Test plan
- Unit: a Vitest test runs dependency-cruiser with the repo's config on a fixture tree holding a
  web → db import and expects one violation (criterion 2).
- By hand: a fresh clone in a new folder (criterion 1); one PR made red on purpose, then fixed
  (criterion 3).

## Notes / open questions
- Do `apps/web` and `apps/mobile` get Next.js and Expo installed now, or stay plain TypeScript packages
  until their first screen? P0-04b needs both to typecheck the generated client.
- The 100% branch gate on `test:domain` needs a Vitest coverage provider, which the stack table doesn't
  name: confirm it in the plan (CLAUDE.md rule 12).
