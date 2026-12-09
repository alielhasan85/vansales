# ADR-013: Better Auth with organizations + device binding
Status: Accepted · extended by ADR-024

**Context:** Need web sessions, mobile tokens, multi-tenant orgs. Auth.js is weak for Expo.

**Decision:** Better Auth; permission-key RBAC; salesman login only from bound devices.

**Rejected:**
- Auth.js v5: weak for Expo; Better Auth handles web and mobile login and multiple tenants.

**Consequences:** One library handles web cookies, mobile tokens and multiple tenants.
