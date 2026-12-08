# Offline sync protocol v1

## Principles
Server authoritative · client works a full day offline · every mutation idempotent · no edits to posted documents,
so no merge conflicts: only **accept / reject**.

## Device side
- Local SQLite (Drizzle) holds: scoped master data (products, prices, route customers + credit status,
  van stock, settings) and the day's documents.
- Every command (`sale.create`, `collection.create`, `visit.checkIn`, …) is validated by the SAME `packages/domain`
  rule as the server, applied locally, and appended to `outbox`:
  `{ id: uuidv7, protocolVersion, type, payload, deviceId, deviceSeq, clientTime, gps, appVersion }`.
- Document numbers come from a **reserved series per device** (`V01-000123`). Gap-free; voids keep their number.

## Endpoints
- `POST /v1/sync/push` — ordered batch (≤ 200 items). Each item → `accepted | rejected(reason) | duplicate`.
  Server re-runs domain rules with authoritative state. Rejected sales become **exceptions** in the supervisor queue
  (never silently dropped; stock/cash stays traceable). A supervisor resolves each one: force-accept, accept and
  charge the salesman (1300), or convert to a stock/cash adjustment. Each needs a permission and a reason, and is
  audited. Their posting rows are agreed in [ledger.md](ledger.md) when M06 builds them.
- `GET /v1/sync/pull?cursor=` — changes since the cursor for the device scope (archived flag instead of deletes).
  - Each master row stores `change_xid`: the `xid8` of its last writing transaction, set by trigger. Pull serves
    rows with `prev_watermark ≤ change_xid < pg_snapshot_xmin(pg_current_snapshot())`, ordered by
    (change_xid, id). The new cursor is that xmin (+ page position). A late-committing row is never skipped; a
    long transaction only delays it.
  - **Scope growth** (customer added to the route, van reassigned): pull first sends the full current state of
    the added rows, then continues. **Scope shrink:** pull lists the rows to drop.
- `POST /v1/sync/hello` — protocol version, app version, device binding check, clock offset, number-series top-up.

## Credit offline
Day open syncs balances + overdue status. Offline check = last synced balance + today's local documents.
Over-limit sale requires an **approval code**: supervisor generates a short code bound to
(customer, max amount, expiry), verified offline with a per-device secret (HMAC/TOTP style). The server re-checks
every code on push ([security.md](security.md#device-held-secrets)). Which phase ships approval codes and cheques
is open: [M07](../modules/M07-credit-control.md#open-issues).

## Lost or broken device
- The app pushes whenever it is online and shows the count of unsynced documents.
- Revoking a device closes every reserved number above its last synced one as "lost with device" (M01-I4).
- A supervisor re-enters a sale from its printed copy under the original number: flagged, and it needs approval.
- Settlement uses the counted cash and stock; the gap stays variance until the re-entry lands.

## Versioning
`protocolVersion` in every item. Server supports current and previous version. `minAppVersion` returned by `hello`;
older apps are forced to update (EAS Update / store). Migrations are expand/contract so old apps keep syncing.

## Tests required
Replay tests: a recorded offline day (100+ commands, with connectivity gaps, duplicates, out-of-order batches)
must produce identical ledgers on every replay.
