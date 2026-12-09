# ADR-016: Prisma for CRUD, SQL for ledger and reports
Status: Accepted

**Context:** Prisma is familiar (Menumize, the founder's other SaaS, uses it), but ledger locking and reporting need precise SQL.

**Decision:** Prisma models + migrations; TypedSQL/raw SQL in repo files for locking (`FOR UPDATE`), aggregates and rollups; RLS/triggers in SQL files.

**Rejected:**
- Prisma for everything, ledger and reports included: ledger locking and reporting need precise SQL.

**Consequences:** Productivity without hiding critical SQL.
