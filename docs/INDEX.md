# INDEX — where things are

Load a doc only when the task needs it. Read sections, not files: grep the heading, then read that section.

## Always loaded

| Doc | Holds |
|---|---|
| [CLAUDE.md](../CLAUDE.md) | Hard rules, commands, where to start |
| [NOW.md](NOW.md) | What we do next: rows with budget and "Done when" |

## Load when needed

| Doc | Holds | Load when |
|---|---|---|
| [WORKFLOW.md](WORKFLOW.md) | The doc system, lanes, task lifecycle, Definition of Done | Creating a task, changing docs or process |
| [PRODUCT.md](PRODUCT.md) | Vision, roles, business model, phases, "not now" | Planning only (`/new-task` greps it). Never for coding |
| [BACKLOG.md](BACKLOG.md) | Found, not doing | `/new-task`, `/end-session` |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Stack, repo layout, dependency rules, request path, scalability | Infra or cross-cutting tasks |
| [architecture/ledger.md](architecture/ledger.md) | Double-entry GL, chart of accounts, posting rules | Anything touching money or stock |
| [architecture/sync.md](architecture/sync.md) | Offline sync protocol v1 | Mobile data, push/pull, numbering |
| [architecture/security.md](architecture/security.md) | Tenancy/RLS, auth, devices, anti-fraud, audit | Auth, permissions, new tables |
| [architecture/data.md](architecture/data.md) | IDs, money, time, naming, migrations, GPS storage | New tables, migrations |
| `decisions/ADR-*.md` | One decision each: context, decision, rejected, consequences | The task lists it, or a rule is questioned |
| `tasks/<ID>.md` | The spec of one open task | Working that task |
| `hand-checks/<ID>.md` | The founder's manual checks for one task | Testing that task |
| `generated/` | API map per module, invariant report. **Never edit by hand** | Searched by `/start-session` before every plan |

Templates: [tasks/_TEMPLATE.md](tasks/_TEMPLATE.md) · [modules/_TEMPLATE.md](modules/_TEMPLATE.md) ·
[decisions/_TEMPLATE.md](decisions/_TEMPLATE.md).

## Modules

Each module doc holds what the module owns, its invariants (with IDs) and the commands still to build.
What already exists in code is in its generated API map (`generated/api/<slug>.md`, from P0-09 on).

| Module | Doc |
|---|---|
| M01 Tenancy, users, devices | [modules/M01-tenancy-devices.md](modules/M01-tenancy-devices.md) |
| M02 Catalog & pricing | [modules/M02-catalog-pricing.md](modules/M02-catalog-pricing.md) |
| M03 Suppliers & procurement | [modules/M03-suppliers-procurement.md](modules/M03-suppliers-procurement.md) |
| M04 Inventory | [modules/M04-inventory.md](modules/M04-inventory.md) |
| M05 Customers & routes | [modules/M05-customers-routes.md](modules/M05-customers-routes.md) |
| M06 Van operations | [modules/M06-van-operations.md](modules/M06-van-operations.md) |
| M07 Credit control | [modules/M07-credit-control.md](modules/M07-credit-control.md) |
| M08 Cash custody & settlement | [modules/M08-cash-settlement.md](modules/M08-cash-settlement.md) |
| M09 GPS tracking | [modules/M09-gps-tracking.md](modules/M09-gps-tracking.md) |
| M10 Costing & profitability | [modules/M10-costing-profitability.md](modules/M10-costing-profitability.md) |
| M11 Commissions | [modules/M11-commissions.md](modules/M11-commissions.md) |
| M12 Reporting | [modules/M12-reporting.md](modules/M12-reporting.md) |
| M13 Platform / SaaS | [modules/M13-platform-saas.md](modules/M13-platform-saas.md) |

## Claude Code setup

| Piece | Loads | Holds |
|---|---|---|
| `.claude/rules/*.md` | When Claude reads or edits a file matching the rule's `paths:` | `domain`, `money`, `ledger`, `db`, `sync`: ≤ 40 lines each, ending in doc links |
| `.claude/skills/*/SKILL.md` | When the founder types the command | `/new-task`, `/start-session`, `/end-session` |
