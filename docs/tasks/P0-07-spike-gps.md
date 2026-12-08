# P0-07 — SPIKE: 10-hour background GPS on target Android
Module: M09 · Phase: P0

## Goal
Expo dev client with background location task, adaptive sampling, batch upload; measure battery and point quality over a real working day.

## Context to load
- docs/modules/M09-gps-tracking.md
- docs/ARCHITECTURE.md (Scalability: GPS)

## Acceptance criteria
1. Tracking survives screen off and app in background for a full day.
2. Battery use documented; sampling settings chosen.

## Test plan
Automated tests for every criterion where possible; spikes end with a findings note in this file.
