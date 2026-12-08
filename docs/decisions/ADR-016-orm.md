# ADR-016: Prisma for CRUD, SQL for ledger and reports
Status: Accepted

**Context:** Prisma is familiar (Menumize), but ledger locking and reporting need precise SQL.

**Decision:** Prisma models + migrations; TypedSQL/raw SQL in repo files for locking (`FOR UPDATE`), aggregates and rollups; RLS/triggers in SQL files.

**Consequences:** Productivity without hiding critical SQL.
