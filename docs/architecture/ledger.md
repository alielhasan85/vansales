# Ledger design (money + stock) — the core of "where money leaks"

Two append-only ledgers, posted together in one DB transaction by `packages/ledger`:

1. **General ledger (double-entry, money):** `journal` (header) + `journal_line` (account, debit, credit, currency,
   fx_rate, base_amount, dimensions). Invariant: Σdebit = Σcredit per journal in base currency.
2. **Stock ledger (quantities):** `stock_movement` (product, lot?, location, qty in base unit ± , unit_cost).
   Invariant: on-hand(location) = Σ movements ≥ 0 for vans.

Dimensions on every line: `tenant_id, location_id?, van_id?, salesman_id?, customer_id?, supplier_id?, product_id?, work_day_id?`.
This is what makes "profit per trip / van / customer / product" a query, not a project.

## Default chart of accounts (tenant can extend)
| Code | Account | Sub-ledger by |
|---|---|---|
| 1000 | Cash in custody | salesman |
| 1010 | Bank | bank account |
| 1100 | Accounts receivable | customer |
| 1150 | Cheques on hand | cheque |
| 1200 | Inventory | location (warehouse / van) |
| 1300 | Salesman receivable (shortages) | salesman |
| 2000 | Accounts payable | supplier |
| 2100 | VAT payable | |
| 3000 | Owner equity | |
| 4000 | Sales | product, customer |
| 4100 | Sales returns | |
| 4200 | Discounts given | salesman |
| 5000 | Cost of goods sold (at transfer price) | product |
| 5100 | Breakage / damage / expiry | location |
| 5200 | Customer deductions (listing, rebates) | customer |
| 6000 | Fuel | van |
| 6100 | Vehicle maintenance | van |
| 6200 | Salaries | salesman |
| 6300 | Commissions | salesman |
| 6400 | Bad debt | customer |
| 6500 | Cash over/short | salesman |

## Posting rules (examples — each is a pure function in domain returning lines)
| Event | Journal | Stock |
|---|---|---|
| Purchase from farm at transfer price | Dr 1200 Inventory(WH) / Cr 2000 AP(farm) | +qty WH |
| Load-out to van | Dr 1200 Inventory(van) / Cr 1200 Inventory(WH): same account, the location dimension moves | −WH +van |
| Load-in from van | Dr 1200 Inventory(WH) / Cr 1200 Inventory(van) | −van +WH |
| Cash sale | Dr 1000 Cash(salesman) / Cr 4000 Sales; Dr 5000 COGS / Cr 1200(van) | −van |
| Credit sale | Dr 1100 AR(customer) / Cr 4000; COGS as above | −van |
| Sale with VAT | Dr 1000 or 1100 gross / Cr 4000 net / Cr 2100 VAT; COGS as above | −van |
| Discounted sale (gross method: 4200 tracks discounts by salesman) | Dr 1000 or 1100 net + Dr 4200 discount / Cr 4000 at list; COGS as above | −van |
| Collection | Dr 1000 Cash(salesman) / Cr 1100 AR | |
| Cheque received | Dr 1150 / Cr 1100; deposit: Dr 1010 / Cr 1150; bounce: Dr 1100 / Cr 1150 + block customer | |
| Customer return (sellable) | Dr 4100 / Cr 1100 or 1000; Dr 1200(van) / Cr 5000 | +van |
| Breakage | Dr 5100 / Cr 1200(van) | −van |
| Bank deposit by salesman | Dr 1010 / Cr 1000(salesman) | |
| Settlement shortage | Dr 1300 Salesman receivable / Cr 1000(salesman) | |
| Settlement overage | Dr 1000(salesman) / Cr 6500 Cash over/short | |
| Expense paid from salesman cash (M08) | Dr 6000 or 6100 (van) / Cr 1000(salesman) | |
| Bad-debt write-off (owner only) | Dr 6400 / Cr 1100 | |

## Rules
- Posted rows are immutable: DB role has no UPDATE/DELETE on ledger tables; a trigger rejects it anyway. Document
  headers change only their lifecycle columns, and the money effect is a new journal ([ADR-022](../decisions/ADR-022-document-lifecycle-columns.md)).
- Correction = reversing journal linked by `reverses_journal_id`.
- Projections (`stock_on_hand`, `customer_balance`, `salesman_cash`) are updated in the same transaction and can be
  rebuilt from ledgers by `npm run ledger:rebuild`; a nightly job verifies projection == ledger and alerts on drift.
- Credit check and stock check lock the projection row (`SELECT … FOR UPDATE`) to prevent races.
- Base currency per tenant (USD for Naya). LBP documents store original amount + frozen fx_rate.
