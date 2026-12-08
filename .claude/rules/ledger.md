---
paths:
  - "packages/ledger/**"
  - "**/*{posting,Posting,journal,Journal,ledger,Ledger}*"
---

# Ledgers (ADR-004, ADR-022)

- **Two append-only ledgers, posted together in one DB transaction:** the GL (`journal` +
  `journal_line`, balanced: Σdebit = Σcredit in base currency) and the stock ledger (`stock_movement`).
- **Posted rows are never UPDATEd or DELETEd.** The app role has no grants and a trigger rejects it
  anyway. A correction is a reversing journal linked by `reverses_journal_id`.
- **Posting rules are pure functions in `packages/domain`** that return lines; `packages/ledger` only
  writes them.
- **A new or changed posting rule is agreed in `docs/architecture/ledger.md` first,** with the
  founder's yes. That table is the accounting spec a person checks.
- **Projections** (`stock_on_hand`, `customer_balance`, `salesman_cash`) are updated in the same
  transaction and must equal a rebuild from the ledgers.
- **Credit and stock checks lock the projection row** (`SELECT … FOR UPDATE`).
- **Every line carries its dimensions:** tenant, location, van, salesman, customer, supplier, product, work day.

Docs: `docs/architecture/ledger.md` · ADR-004 · ADR-022 · ADR-016
