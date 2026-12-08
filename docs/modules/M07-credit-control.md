# M07 — Credit control
Phase: P2

## Owns (entities)
CreditTerms, CustomerBalance(projection), Aging, ApprovalCode, CreditOverride, Cheque, PromiseToPay

## Invariants (must always hold; each has a test named with its ID)
- **M07-I1** Sale blocked if new balance > limit OR oldest overdue > max days OR customer blocked — unless valid approval code.
- **M07-I2** Bounced cheque re-opens debt and blocks customer automatically.
- **M07-I3** Write-off only by owner.
- **M07-I4** Credit terms changes are audited and need permission.

## Commands to build (writes)
checkCredit(pure), setCreditTerms, issueApprovalCode, registerCheque, depositCheque, bounceCheque, writeOff

## Events emitted (outbox)
customer.overdue, cheque.bounced

## Open issues
- Approval codes and cheques: P2 (this module, [sync.md](../architecture/sync.md#credit-offline)) or P4
  (PRODUCT.md)? If P4, an over-limit sale is blocked in P2. Ask the founder when M07 is built.
- Customer balances per currency or base only, and the FX gain/loss account for a collection at another rate.
  Ask the founder when M07 is built.

## Code
Generated (ADR-021): [public API](../generated/api/m07-credit-control.md) · [invariant tests](../generated/invariants.md)
