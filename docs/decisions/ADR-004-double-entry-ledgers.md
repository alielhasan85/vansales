# ADR-004: Double-entry GL + stock ledger; balances are projections
Status: Accepted

**Context:** Goal of the product is finding money leaks; balances that can be edited hide leaks.

**Decision:** Every financial event posts a balanced journal; every quantity change posts a stock movement. Balances are projections updated in the same transaction and rebuildable.

**Rejected:**
- Editable balances: they hide leaks.

**Consequences:** P&L, aging, cash custody and per-dimension profit become queries. Slightly more work per feature, far less reconciliation pain.
