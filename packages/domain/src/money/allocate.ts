// Splits a total into parts in proportion to weights, for example spreading a discount across the lines
// of an invoice. The parts always add up exactly to the total, and the leftover coins always go to the
// same lines, so the phone and the server produce the same split.

import type { Money } from './money';

/** Splits a total across non-negative weights by largest remainder; the parts sum exactly to it. */
export function allocate(total: Money, weights: readonly bigint[]): Money[] {
  // Throws RangeError on an empty list, a negative weight, or weights that sum to 0.
  if (weights.length === 0) throw new RangeError('Cannot allocate across no weights');
  let weightSum = 0n;
  for (const weight of weights) {
    if (weight < 0n) throw new RangeError(`Weights must not be negative, got ${String(weight)}`);
    weightSum += weight;
  }
  if (weightSum === 0n) throw new RangeError('Weights must not all be 0');

  // A negative total is split as its absolute value, then negated.
  const sign = total.amount < 0n ? -1n : 1n;
  const units = total.amount * sign;
  const shares = weights.map((weight, index) => ({
    index,
    amount: (units * weight) / weightSum,
    remainder: (units * weight) % weightSum,
  }));

  // Leftover units go one each to the largest remainders, ties to the lower index, so the phone and
  // the server always compute the same split.
  let leftover = units - shares.reduce((acc, share) => acc + share.amount, 0n);
  const byRemainder = [...shares].sort((a, b) =>
    a.remainder === b.remainder ? a.index - b.index : a.remainder > b.remainder ? -1 : 1,
  );
  for (const share of byRemainder) {
    if (leftover === 0n) break;
    share.amount += 1n;
    leftover -= 1n;
  }

  return shares.map((share) => ({ amount: share.amount * sign, currency: total.currency }));
}
