# P0-05 — Ledger core
Module: — · Phase: P0

## Goal
packages/ledger: journal/journal_line/stock_movement tables, posting engine, immutability triggers, projections, rebuild command.

## Context to load
- docs/architecture/ledger.md
- docs/decisions/ADR-004-*
- docs/decisions/ADR-022-*
- docs/decisions/ADR-016-*

## Acceptance criteria
1. Unbalanced journal is rejected.
2. UPDATE on a posted line fails at DB level.
3. rebuild reproduces projections exactly after random property-test postings.

## Test plan
Automated tests for every criterion where possible; spikes end with a findings note in this file.
