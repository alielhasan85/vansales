# P0-06 — SPIKE: Arabic receipt on real Bluetooth printer
Module: — · Phase: P0

## Goal
Throwaway-quality Expo screen: render a sample Arabic/English receipt to bitmap and print via ESC/POS on the chosen 58/80 mm printer. Output: findings note + chosen printer model + library.

## Context to load
- docs/ARCHITECTURE.md (Printing)

## Acceptance criteria
1. Arabic text prints correctly shaped and right-aligned.
2. Print time < 5 s; reconnect after printer sleep works.

## Test plan
Automated tests for every criterion where possible; spikes end with a findings note in this file.
