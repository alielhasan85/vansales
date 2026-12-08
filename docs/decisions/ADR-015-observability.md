# ADR-015: Structured logs, Sentry, audit separate from logs
Status: Accepted

**Context:** Field issues on phones are invisible without telemetry.

**Decision:** pino JSON logs with requestId/tenantId/deviceId; Sentry on api/web/mobile; sync metrics; audit log is a business table, not logs.

**Consequences:** Debuggable production from day one.
