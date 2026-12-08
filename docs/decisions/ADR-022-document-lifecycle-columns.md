# ADR-022: Ledger rows are immutable; document headers change only lifecycle columns
Status: Accepted · 2026-12-08 · Supersedes ADR-005

**Context:** ADR-005 banned UPDATE on every ledger and document table. But a void, a submitted or settled
work day and a cheque's state each change a document after it is posted. App-level discipline erodes:
fraud and bugs both edit history, so the database must still refuse everything else.

**Decision:**
- Ledger rows (`journal`, `journal_line`, `stock_movement`) and document lines: no UPDATE or DELETE
  grant for the app role, and a trigger rejects both anyway.
- Document headers: the app role has a column-level `GRANT UPDATE` on the lifecycle columns only
  (`status`, `voided_at`, `voided_by`, `void_reason`, `locked_at`). A BEFORE UPDATE trigger rejects a
  change to any other column and any status move outside the document's transition table:
  - invoice: posted → voided
  - work day: open → submitted → settled
  - cheque: on_hand → deposited → cleared | bounced
- Every transition writes `audit_log`. Its money or stock effect is always a new journal (a reversal for a
  void), never an edit of posted lines. Voids keep their number.

**Rejected:**
- Insert-only void and status documents: every reader would join them to learn a document's current state.
- App-level discipline (UPDATE granted, the code behaves): one bug or one bad actor edits history.

**Consequences:** A new document type lists its lifecycle columns and its transition table before its
migration. Standard columns: [data.md](../architecture/data.md). Posting: [ledger.md](../architecture/ledger.md#rules).
