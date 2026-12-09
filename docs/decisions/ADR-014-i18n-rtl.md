# ADR-014: Arabic RTL first-class, shared keys
Status: Accepted

**Context:** Primary users read Arabic; receipts must print Arabic.

**Decision:** Shared key files; every screen tested in ar/en; receipts rendered to bitmap.

**Rejected:**
- Arabic text sent straight over ESC/POS: cheap printers can't shape Arabic, so receipts print as a bitmap.

**Consequences:** No late RTL refactor.
