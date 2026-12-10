// Converts money between the currency a sale is written in and the company's own currency (for
// example Lebanese pounds and US dollars), using the exchange rate frozen on that sale. It knows how
// many decimals each currency has, reads an exchange rate sent as text, and does the math with whole
// numbers only, so the phone, the server and an accountant's spreadsheet always land on the same amount.

import type { Money } from './money';

// Minor-unit digits per currency (ADR-027). A new currency is a new row, its digits checked against CLDR.
const digits: ReadonlyMap<string, number> = new Map([
  ['USD', 2],
  ['LBP', 0],
]);

/** Minor-unit digits of a currency (ADR-027: USD 2, LBP 0); throws `RangeError` if it isn't in the table. */
export function minorUnits(currency: string): number {
  const found = digits.get(currency);
  if (found === undefined) {
    throw new RangeError(`Currency ${currency} is not in the minor-units table`);
  }
  return found;
}

/** A frozen fx rate, exactly `units / 10^scale` document-currency units per one base unit (ADR-025, ADR-028). */
export type FxRate = { readonly units: bigint; readonly scale: bigint };

// ADR-028: at most 12 integer digits and 10 decimals, no sign, exponent or leading zero. Trailing zeros
// pass, because that is how Postgres prints a numeric(22,10).
const rateFormat = /^(0|[1-9]\d{0,11})(\.\d{1,10})?$/;
const maxScale = 10n;
const maxIntegerDigits = 12n;

/** Parses an `fx_rate` decimal string (≤ 12 integer digits, ≤ 10 decimals, > 0); throws `RangeError` otherwise. */
export function parseFxRate(wire: string): FxRate {
  if (!rateFormat.test(wire)) {
    throw new RangeError(
      `Fx rate must be a decimal with at most 12 integer digits and 10 decimals, got "${wire}"`,
    );
  }
  const point = wire.indexOf('.');
  const scale = point === -1 ? 0n : BigInt(wire.length - point - 1);
  const units = BigInt(wire.replace('.', ''));
  if (units === 0n) throw new RangeError(`Fx rate must be positive, got "${wire}"`);
  return { units, scale };
}

// num / den rounded to the nearest integer, a tie away from zero (ADR-027). Requires den > 0, which the
// rate guard in convert ensures.
function divideRoundHalfAwayFromZero(num: bigint, den: bigint): bigint {
  const magnitude = num < 0n ? -num : num;
  const quotient = magnitude / den;
  const rounded = 2n * (magnitude % den) >= den ? quotient + 1n : quotient;
  return num < 0n ? -rounded : rounded;
}

/** Converts an amount between a document and the base currency at a frozen rate, rounded half away from zero (ADR-027). */
export function convert(
  amount: Money,
  pair: { readonly document: string; readonly base: string },
  rate: FxRate,
): Money {
  // Throws RangeError on a rate parseFxRate wouldn't produce, a currency missing from the table, a
  // same-currency pair at a rate other than 1, or an amount in neither currency of the pair.
  // The scale is bounded before it is used as an exponent.
  if (
    rate.units <= 0n ||
    rate.scale < 0n ||
    rate.scale > maxScale ||
    rate.units >= 10n ** (maxIntegerDigits + rate.scale)
  ) {
    throw new RangeError(
      `Fx rate must be positive with at most 12 integer digits and 10 decimals, got ${String(rate.units)} / 10^${String(rate.scale)}`,
    );
  }
  const documentScale = 10n ** BigInt(minorUnits(pair.document));
  const baseScale = 10n ** BigInt(minorUnits(pair.base));
  const rateScale = 10n ** rate.scale;
  if (pair.document === pair.base && rate.units !== rateScale) {
    throw new RangeError(`A ${pair.document} document at a ${pair.base} base needs a rate of 1`);
  }

  // Document → base divides by the rate, base → document multiplies by it; both stay exact in bigint
  // until the one rounding step.
  if (amount.currency === pair.document) {
    return {
      amount: divideRoundHalfAwayFromZero(
        amount.amount * baseScale * rateScale,
        documentScale * rate.units,
      ),
      currency: pair.base,
    };
  }
  if (amount.currency === pair.base) {
    return {
      amount: divideRoundHalfAwayFromZero(
        amount.amount * rate.units * documentScale,
        baseScale * rateScale,
      ),
      currency: pair.document,
    };
  }
  throw new RangeError(
    `Cannot convert ${amount.currency} at a ${pair.document} / ${pair.base} rate`,
  );
}
