# ADR-001: Modular monolith
Status: Accepted

**Context:** Need speed now and scale later without distributed-systems cost.

**Decision:** One API service and one DB, split into modules with public `index.ts` APIs; boundaries enforced by dependency-cruiser.

**Consequences:** Simple deploys and transactions across modules. Splitting later follows module lines.
