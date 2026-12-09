# ADR-007: Offline-first mobile with owned sync protocol
Status: Accepted

**Context:** Bekaa/Beirut routes lose signal; sales can't stop.

**Decision:** expo-sqlite + Drizzle locally, outbox + versioned push/pull (see architecture/sync.md). Server authoritative; accept/reject only.

**Rejected:**
- A PWA: background GPS and Bluetooth printing don't work reliably in one.
- Capacitor: the app needs native background GPS, Bluetooth printing, scanning and offline work.
- A third-party sync engine: vendor lock-in.

**Consequences:** We own the protocol (no vendor lock-in). Must invest in replay tests.
