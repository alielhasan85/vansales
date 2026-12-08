# ADR-013: Better Auth with organizations + device binding
Status: Accepted · extended by ADR-024

**Context:** Need web sessions, mobile tokens, multi-tenant orgs. Auth.js is weak for Expo.

**Decision:** Better Auth; permission-key RBAC; salesman login only from bound devices.

**Consequences:** Deviation from ChickTrack's Auth.js — justified by mobile + tenancy needs.
