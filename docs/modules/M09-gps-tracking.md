# M09 — GPS tracking
Phase: P3 (spike P0)

## Owns (entities)
GpsPoint(partitioned), Trip, Stop, GeofenceEvent

## Invariants (must always hold; each has a test named with its ID)
- **M09-I1** Points accepted only during an open work day from the bound device.
- **M09-I2** Mock-location points are stored but flagged.
- **M09-I3** Check-in outside geofence is flagged, not blocked (configurable).

## Commands to build (writes)
ingestPoints(batch), computeTrip(job)

## Events emitted (outbox)
geofence.violation, gps.mock

## Open issues
None.

## Code
Generated (ADR-021): [public API](../generated/api/m09-gps-tracking.md) · [invariant tests](../generated/invariants.md)
