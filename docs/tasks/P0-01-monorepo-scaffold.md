# P0-01 — Monorepo scaffold & tooling
Module: — · Phase: P0

## Goal
npm workspaces (ADR-020) with apps/api, apps/web, apps/mobile and packages per ARCHITECTURE.md; strict TS, ESLint, Prettier, Vitest, dependency-cruiser rules; one root `npm run check` script (lint + typecheck + deps:check + test); GitHub Actions running it.

## Context to load
- docs/ARCHITECTURE.md#repo-layout
- docs/ARCHITECTURE.md#dependency-rules-enforced-in-ci-by-dependency-cruiser
- docs/decisions/ADR-020-*

## Acceptance criteria
1. `npm ci && npm run check` passes on a clean clone.
2. A deliberate import from web → db fails `npm run deps:check`.
3. CI runs `npm run check` on every PR.

## Test plan
Automated tests for every criterion where possible; spikes end with a findings note in this file.
