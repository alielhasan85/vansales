---
paths:
  - "packages/sync/**"
  - "apps/mobile/**"
---

# Offline sync (ADR-007, ADR-008)

- **The phone works a full day offline.** The server is authoritative: a pushed command is accepted,
  rejected or a duplicate. Never merged.
- **One rule, two places:** every command is validated by the same `packages/domain` function on the
  phone and on the server. Never a phone-only rule.
- **Every mutation is idempotent:** outbox item `id` (UUIDv7) + `deviceId` + `deviceSeq`. Replaying a
  batch changes nothing.
- **No edits to posted documents.** A rejected sale becomes a supervisor exception, never silently dropped.
- **Document numbers come from the device's reserved, gap-free series.** Voids keep their number.
- **`protocolVersion` in every item;** the server supports the current and previous version. Never break
  the oldest supported app: expand/contract.
- **Replay test:** a recorded offline day must produce identical ledgers on every replay.
- **Pull cursor:** `change_xid` below the snapshot's xmin, never a sequence (`docs/architecture/sync.md#endpoints`).
  **Money in payloads and SQLite:** decimal-integer strings (ADR-025).

Docs: `docs/architecture/sync.md` · ADR-007 · ADR-008 · ADR-025
