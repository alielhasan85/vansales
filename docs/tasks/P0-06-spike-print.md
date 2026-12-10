# P0-06 — SPIKE: Arabic receipt on the real Bluetooth printer
Module: — · Phase: P0 · Size: S · Budget: 1 session

## Goal
A throwaway Expo screen prints a sample Arabic/English receipt, rendered to a bitmap and sent as
ESC/POS over Bluetooth, on the chosen 58 or 80 mm printer, and the findings land in an ADR.

## Scope
In: one throwaway Expo dev-client screen with a Print button; a sample receipt (Arabic and English
lines, numbers, a total); bitmap rendering; ESC/POS over Bluetooth to the chosen printer; timing from
tap to paper.
Out (explicitly not now): `packages/print` templates; the receipt QR and its HMAC; real invoice data;
iOS.

## Context to load
- docs/ARCHITECTURE.md#stack (the Printing row)
- docs/decisions/ADR-014-*

## Acceptance criteria
1. (hand) Print the sample receipt → Arabic letters are joined (shaped) and Arabic lines are
   right-aligned.
2. (hand) Tap Print three times in a row → each time, paper comes out in under 5 s from the tap.
3. (hand) Leave the printer until it sleeps → tap Print → it prints without pairing again.

## Test plan
- Device / by hand: the three checks above, on the target phone and printer, times written down.
- Automated: none; the screen is throwaway.

## Notes / open questions
- Needs the printer and the target phone: NOW.md "Founder actions".
- Does the throwaway screen live in `apps/mobile` (installing Expo there) or in a scratch app outside
  the workspaces? Decide in the plan, together with P0-07.
- Spike: findings (printer model, Bluetooth and rendering library, bitmap width, measured times,
  reconnect behaviour) move to an ADR at `/end-session`; this file is then deleted. The library is a
  new dependency, so the ADR records it.
