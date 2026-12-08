# P0-02 — Core libs: money, ids, time
Module: — · Phase: P0

## Goal
packages/domain/core: Money (bigint minor units, currency, fx, allocation), UUIDv7, business-date helpers.

## Context to load
- docs/architecture/data.md
- docs/decisions/ADR-008-*
- docs/decisions/ADR-009-*
- docs/decisions/ADR-010-*
- docs/decisions/ADR-025-*

## Acceptance criteria
1. Property tests: allocation never loses or creates a minor unit.
2. Adding different currencies without fx throws.
3. business_date for 23:30 UTC in Asia/Beirut is the next local day where applicable.

## Test plan
Automated tests for every criterion where possible; spikes end with a findings note in this file.
