# ADR-008: UUIDv7 IDs, separate human document numbers
Status: Accepted

**Context:** IDs must be created offline and sort by time.

**Decision:** UUIDv7 everywhere; per-device reserved, gap-free number series for documents.

**Consequences:** No ID collisions across devices; numbers satisfy accounting expectations.
