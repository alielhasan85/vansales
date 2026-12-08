# ADR-012: Transactional outbox + pg-boss for jobs
Status: Accepted

**Context:** Side effects (notifications, rollups, WhatsApp summary) must not be lost or double-sent.

**Decision:** Write outbox row in the business transaction; pg-boss workers in the API process consume it idempotently.

**Consequences:** No extra infrastructure (queue lives in Postgres). Can swap for a dedicated queue later.
