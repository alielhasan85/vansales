# Security, tenancy, anti-fraud

## Tenancy
- Every tenant table: `tenant_id uuid not null`. Postgres **RLS enabled on every tenant table** with policy
  `tenant_id = current_setting('app.tenant_id')::uuid`.
- API sets `SET LOCAL app.tenant_id` at the start of every transaction (Prisma extension). App runs as a
  non-owner DB role (RLS cannot be bypassed). Migrations run as owner.
- The global tables (a closed list) and the cross-tenant job role: [ADR-023](../decisions/ADR-023-tenancy-global-tables-jobs.md).
  No runtime role has BYPASSRLS.
- CI test: for every tenant table, a query under tenant A cannot see tenant B rows.

## Auth
Better Auth with organizations; an organization is a tenant ([ADR-024](../decisions/ADR-024-better-auth-org-is-tenant.md)).
Web: httpOnly cookie sessions. Mobile: short-lived access token + rotating refresh token in SecureStore.
Permissions checked in service layer by permission key, not role name.

## Devices
Salesman accounts work only on **registered, bound devices** (owner approves binding). Device can be revoked remotely.
Later: Play Integrity attestation, Android Enterprise managed devices.

## Anti-fraud controls (each is a test case)
- Prices come from price lists; salesman discount capped by permission; every discount logged with reason.
- Credit limit / overdue block; overrides need approval codes; all overrides reported.
- Van stock can't go negative; day close needs physical count; variances posted to salesman.
- Expected cash computed by system; counted cash entered by accountant at settlement, not by salesman.
- Gap-free device invoice series; voids need reason + supervisor approval.
- **Signed receipts:** QR on every receipt = invoice id + amount + HMAC → customer/owner can verify a receipt is real.
- GPS: geofenced check-in; mock-location flag; distance vs odometer check.
- Server time authoritative; client clock offset recorded; large drift flagged.
- Audit log: append-only (who, what, when, device, GPS, before/after) for every command.

## Device-held secrets
Approval-code and receipt-QR HMAC keys are per device, rotated at day open and revoked with the device. A phone
can be rooted, so they give **detection, not prevention**:
- The server re-verifies every approval code on push against its issued-code record. An unknown, reused or
  over-amount code makes an exception.
- Receipt QR verification looks up the server's invoice (id + amount), not only the HMAC.
- Wrong tries are limited: the device locks after N wrong codes; the verify endpoint is rate-limited.

## Data protection
Secrets in platform secret store, never in repo. PII minimal. Photos in private bucket, presigned URLs (short expiry).
Rate limiting per device and per IP. Dependency scanning (Renovate + audit) in CI.
