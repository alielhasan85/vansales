# BACKLOG — found, not doing

One line each: `- <what> · <where it was found> · <date>`.

A line moves to [NOW.md](NOW.md) only when the founder says so, and then gets a task through
`/new-task`. Never create a task file straight from here. Planned product phases (P1–P6) live in
[PRODUCT.md](PRODUCT.md#phases-each-ends-usable-in-the-real-business), not here.

- Returnable containers (crates, trays) tracked per customer · DOCS-1 Q1 · 2026-12-08
- Nightly projection-drift job and alert (pg-boss, ledger.md#rules) has no task; P0-05b leaves it out · DOCS-2 · 2026-12-09
- "Rejected" lines for ADR-003, 008, 015, 018 and 019: the founder's claude.ai chats didn't cover them · DOCS-2 · 2026-12-09
- M01 DeviceBinding and NumberSeries (M01-I2…I4) have no task; P1's offline sale needs device numbers · DOCS-2 · 2026-12-09
- Design track: a ride-along day with Naya's salesman and a clickable prototype of the salesman app, before P1's screens · review vs mature van-sales apps · 2026-12-09
- No task installs Next.js and the Tailwind presets into `apps/web`, or Expo into `apps/mobile` (plain TypeScript until their first screen, ADR-026); that screen's task must · P0-01 · 2026-12-10
- UUIDv7s made in the same millisecond don't sort among themselves (random bits); sync orders by `deviceSeq`, a monotonic counter would fix it · P0-02 · 2026-12-10
- `businessDate` (`Intl` with `timeZone`) hasn't run on Hermes: run the `domain/time` tests on the target Android once `apps/mobile` has Expo · P0-02 · 2026-12-10
- ADR-025's `^-?\d+$` accepts non-canonical amounts (`"007"`, `"-0"`), so one value has two strings; matters if amounts are hashed or compared as strings (idempotency keys, P0-08) · P0-02 · 2026-12-10
- Validate the tenant time zone as a canonical IANA name where M01 stores it: `Intl` also takes offsets like `+02:00`, which ignore Beirut's DST · P0-02 review · 2026-12-10
- `Money` is a structural type, so a `{ amount, currency }` literal skips `money()`'s currency check; a branded type would need an ADR · P0-02 review · 2026-12-10
- First document task: the `fx_rate` column, Zod schema and `formatFxRate` (ADR-028 consequences), and the base amounts of lines vs the total (suggested: convert the total once, then `allocate()` it across lines by document amount) · P0-02b · 2026-12-10
- `convert` and `multiply` can return an amount outside Postgres int8, and `formatAmount` doesn't check: check the range where documents are written, so a phone never syncs an amount the server rejects · P0-02b review · 2026-12-10
- `parseAmount` and `parseFxRate` echo the whole rejected input in their error message, so a huge string lands in logs and Sentry: truncate it, or cap the request body in P0-04a · P0-02b review · 2026-12-10
