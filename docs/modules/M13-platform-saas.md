# M13 — Platform / SaaS
Phase: P5

## Owns (entities)
Plan, Subscription, UsageMeter(vans), TenantSetting, ApiKey, Webhook

## Invariants (must always hold; each has a test named with its ID)
- **M13-I1** Plan limits enforced in services (vans, users).
- **M13-I2** Tenant data export available at any time.

## Commands to build (writes)
onboardTenant, changePlan, issueApiKey, registerWebhook

## Events emitted (outbox)
tenant.created

## Open issues
None.

## Code
Generated (ADR-021): [public API](../generated/api/m13-platform-saas.md) · [invariant tests](../generated/invariants.md)
