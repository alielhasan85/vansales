# ADR-026: Toolchain: source-only packages, ESLint + Prettier, Vitest with v8 coverage
Status: Accepted · 2026-12-10 · Extends ADR-003 (the coverage gate)

**Context:** P0-01 builds the monorepo. The stack table names npm workspaces, strict TypeScript, Vitest
and dependency-cruiser, but not how packages are consumed, the linter and formatter, the coverage
provider behind the 100% branch gate, or the Node and TypeScript versions.

**Decision:**
- Every `@vansales/*` workspace is an ESM package exporting its TypeScript source
  (`exports: "./src/index.ts"`). No package has a build step: its consumer compiles it.
- Tooling devDependencies live in the root `package.json`. Their configs live in `packages/config`
  (tsconfig base, ESLint, Prettier, dependency-cruiser) and the root files point at them.
- ESLint with typescript-eslint `strictTypeChecked`. Inline config is off (`noInlineConfig`), so no file
  can disable a rule (CLAUDE.md rule 13). Skipped or focused tests are lint errors, and so are clock,
  randomness, env, console and timers in `packages/domain/src` outside tests (ADR-003).
  `@ts-expect-error` with a description stays allowed, for type tests that prove a wrong call fails.
- Prettier formats code, JSON and YAML, not markdown.
- Vitest with `@vitest/coverage-v8`. `test:domain` fails below 100% coverage of `packages/domain/src`
  (branches, lines, functions and statements, so an untested file fails), and `npm run check` runs it.
- Node 22 (`.nvmrc`); LF line endings everywhere (`.gitattributes`).
- TypeScript 6.x, the JavaScript compiler: typescript-eslint supports `<6.1` and dependency-cruiser
  skips 7.0, the native port.
- `apps/web` and `apps/mobile` stay plain TypeScript packages until their first screen installs
  Next.js or Expo.

**Rejected:**
- A build step per package: stale `dist/` folders and a watch process, while every consumer compiles TS.
- Istanbul coverage: it instruments the code and runs slower; v8 is Vitest's default.
- Biome: one tool instead of two, but no type-aware lint rules.
- Next.js and Expo now: two large installs before any screen needs them.

**Consequences:** One `npm run check` covers format, lint, types, dependency rules, tests and domain
coverage, locally and in CI. The API needs a bundler or a TypeScript runner when P0-04a gives it a
runtime. Moving to TypeScript 7 waits for typescript-eslint and dependency-cruiser to support it.
