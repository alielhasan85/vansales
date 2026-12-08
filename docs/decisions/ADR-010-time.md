# ADR-010: UTC timestamps + tenant business date
Status: Accepted

**Context:** Work days, aging and reports depend on local dates; device clocks lie.

**Decision:** timestamptz UTC; `business_date` from tenant timezone; server time authoritative; client time stored for audit.

**Consequences:** Correct daily cut-offs across timezones (GCC later).
