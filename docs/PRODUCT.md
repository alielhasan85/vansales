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
- **P0 Foundations & risk spikes (2–3 wk):** repo, CI, boundaries, DB+RLS, auth, money/time/ID libs, GL core,
  sync skeleton. Spikes on real hardware: Arabic bitmap receipt on the chosen Bluetooth printer; 10-hour background
  GPS on the chosen Android phone; offline push/pull round trip.
- **P1 Walking skeleton (1–2 wk):** one product, one warehouse, one van, one customer, end to end:
  load-out → offline sale → print → sync → collection → settlement → GL balances to zero.
- **P2 MVP: run one van for real (4–6 wk):** full M02, M04, M05 (basic), M06, M07, M08, daily report.
  Exit: a full Beirut day offline, settlement with zero unexplained variance, owner gets daily summary.
- **P3 Tracking & profit:** M09 live map + geofenced visits, routes, M10 profitability (direct vs middleman), M11.
- **P4 Multi-van & multi-supplier:** M03 procurement + lots/FEFO, supervisors, approval codes, cheques, leak dashboard.
- **P5 SaaS readiness:** onboarding, plans/billing per van, white-label receipts, public API/webhooks,
  e-invoicing adapters, load test at design target, security review.
- **P6 Intelligence:** route optimization, demand forecast, anomaly detection on variances.

## Deliberately NOT now
Microservices · Kubernetes · full event sourcing · iOS salesman app (Android first) · custom BI ·
route optimization · marketplace features. Revisit only with evidence.
