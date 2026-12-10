# PRODUCT — VanSales

## Vision
A serious, multi-tenant **cash van sales / direct-store-delivery (DSD)** platform. A distributor loads vans, sells
from the van, prints receipts, collects cash or controlled credit, and sees **true profit per trip, van, salesman,
customer and product**, with every unit and every dollar accounted for. Product-agnostic: eggs are only the first catalog.

## Business principle encoded in the software
The sales unit **buys** from suppliers (including the owner's farm) at a **transfer price** = what a middleman pays.
All profitability is measured *above* transfer price. If direct sales don't beat the middleman, the dashboard says so.

## Scale path
| Stage | Vans | Suppliers | Tenants |
|---|---|---|---|
| Launch | 1 | own farm | Naya Farms |
| Growth | 5–50 | several farms | 1 |
| SaaS | up to 50+/tenant | any | many (Lebanon → GCC → MENA) |
Design target for load tests: **100 tenants × 25 vans avg (2,500 vans)**.

## Roles
Owner · Admin/Accountant · Supervisor · Warehouse keeper · Salesman (mobile only). Permissions are grants, roles are
bundles a tenant can edit.

## Modules
M01 Tenancy & devices · M02 Catalog & pricing · M03 Suppliers & procurement · M04 Inventory · M05 Customers & routes ·
M06 Van operations · M07 Credit control · M08 Cash custody & settlement · M09 GPS tracking ·
M10 Costing & profitability · M11 Commissions · M12 Reporting · M13 Platform/SaaS. Details: `modules/`.

## Phases (each ends usable in the real business)
Each phase ships in releases. A release is used in the real business for a few days before the next one is
planned. It starts with the simplest version (one price list, one currency); later releases extend it, they
don't rebuild it.

- **P0 Foundations & risk spikes (2–3 wk):** repo, CI, boundaries, DB+RLS, auth, money/time/ID libs, GL core,
  sync skeleton. Spikes on real hardware: Arabic bitmap receipt on the chosen Bluetooth printer; 10-hour background
  GPS on the chosen Android phone; offline push/pull round trip. Alongside: a clickable prototype of the
  salesman app (fake data, Arabic), tried on a ride-along day with Naya's salesman.
- **P1 First cash sale, used for real (2–3 wk):** one van, cash only, one currency, one price list:
  load-out → offline sale → receipt (printed, or on screen / WhatsApp until the printer works) → sync →
  settlement → GL balances to zero. Exit: the real van sells to cash customers with it.
- **P2 Run one van fully (4–6 wk), two releases:** (1) credit customers: credit sales, limit block,
  collections, balance and statement; (2) Lebanon money and returns: LBP and mixed payments with change,
  returns and breakage, expenses paid from the salesman's cash, the owner's daily summary.
  Exit: a full Beirut day offline, settlement with zero unexplained variance, owner gets daily summary.
- **P3 Tracking & profit, two releases:** (1) routes, geofenced visits, no-sale reasons, live map (M09);
  (2) profitability direct vs middleman, van costs (M10).
- **P4 Multi-van & multi-supplier:** supervisors, approval codes, cheques, commissions (M11), M03 procurement
  + lots/FEFO, leak dashboard.
- **P5 SaaS readiness:** onboarding, plans/billing per van, white-label receipts, public API/webhooks,
  e-invoicing adapters, load test at design target, security review.
- **P6 Intelligence:** route optimization, demand forecast, anomaly detection on variances.

## Deliberately NOT now
Microservices · Kubernetes · full event sourcing · iOS salesman app (Android first) · custom BI ·
route optimization · marketplace features. Revisit only with evidence.
