# ADR-005: Posted records are immutable, enforced by the database
Status: Superseded by ADR-022 · 2026-12-08

**Context:** App-level discipline erodes; fraud and bugs both edit history.

**Decision:** No UPDATE/DELETE grants on ledger/document tables for the app role + rejecting triggers. Corrections via reversing entries; voids keep numbers.

**Consequences:** Full audit trail by construction.
