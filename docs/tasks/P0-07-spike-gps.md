# P0-07 — SPIKE: 10-hour background GPS on the target Android
Module: M09 · Phase: P0 · Size: S · Budget: 1 session + real days

## Goal
An Expo dev client tracks location in the background through a real working day on the target
Android, and the battery use and sampling settings land in an ADR.

## Scope
In: an Expo dev client with a background location task; adaptive sampling (about every 50 m or 60 s);
points buffered on the phone and sent in batches every 2–5 min; an export of the day's track and its
gaps; battery readings.
Out (explicitly not now): M09's ingest endpoint and the `gps_point` table; trips, stops and geofences;
the mock-location flag (M09-I2); iOS.

## Context to load
- docs/modules/M09-gps-tracking.md
- docs/ARCHITECTURE.md#scalability-budget-design-target-2500-vans (the GPS bullet)

## Acceptance criteria
1. (hand) Run a full working day with the screen off and the app in the background → the exported
   track covers the whole day, and every gap in it is listed with its cause.
2. (hand) Battery % at the start and the end of that day and the sampling settings used are written
   down → they go into the findings ADR.

## Test plan
- Device / by hand: one or more real working days on the target phone, in the van.
- Automated: none; the tracking code is a spike.

## Notes / open questions
- Needs the target phone: NOW.md "Founder actions".
- Does the dev client live in `apps/mobile` (installing Expo there) or in a scratch app outside the
  workspaces? Decide in the plan, together with P0-06.
- Where do the batches go before the API is deployed: a file on the phone, or a throwaway endpoint?
  Decide in the plan.
- Spike: findings (sampling settings, battery use, the phone settings that keep tracking alive, gap
  causes) move to an ADR at `/end-session`; this file is then deleted.
