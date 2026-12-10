// The basic money type: an amount counted as a whole number of the currency's smallest coin (cents for
// dollars, single pounds for Lebanese pounds), never as a decimal, so nothing is lost to rounding.
// Adding or subtracting amounts in two different currencies is refused, because that needs an exchange
// rate.

/** An exact amount: bigint minor units of an ISO 4217 currency (ADR-009). */
export type Money = { readonly amount: bigint; readonly currency: string };

const currencyCode = /^[A-Z]{3}$/;

/** Builds a `Money`; throws `RangeError` unless the currency is three upper-case letters. */
export function money(amount: bigint, currency: string): Money {
  if (!currencyCode.test(currency)) {
    throw new RangeError(`Currency must be three upper-case letters, got "${currency}"`);
  }
  return { amount, currency };
}

function sameCurrency(a: Money, b: Money): string {
  if (a.currency !== b.currency) {
    throw new RangeError(
      `Cannot combine ${a.currency} and ${b.currency} without an explicit fx conversion`,
    );
  }
  return a.currency;
}

/** Sums two amounts of the same currency; throws `RangeError` when the currencies differ. */
export function add(a: Money, b: Money): Money {
  return { amount: a.amount + b.amount, currency: sameCurrency(a, b) };
}

/** Subtracts `b` from `a` in the same currency; throws `RangeError` when the currencies differ. */
export function subtract(a: Money, b: Money): Money {
  return { amount: a.amount - b.amount, currency: sameCurrency(a, b) };
}

/** Multiplies an amount by an integer quantity, keeping its currency. */
export function multiply(m: Money, factor: bigint): Money {
  return { amount: m.amount * factor, currency: m.currency };
}
