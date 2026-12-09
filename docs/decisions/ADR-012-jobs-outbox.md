# ADR-012: Transactional outbox + pg-boss for jobs
Status: Accepted

**Context:** Side effects (notifications, rollups, WhatsApp summary) must not be lost or double-sent.

**Decision:** Write outbox row in the business transaction; pg-boss workers in the API process consume it idempotently.

**Rejected:**
- Inngest, or Vercel Cron + QStash (the first plan): pg-boss needs no extra infrastructure because the queue lives in Postgres.

**Consequences:** No extra infrastructure (queue lives in Postgres). Can swap for a dedicated queue later.
