// Checks that splitting a total never loses or creates a single coin, that every part is close to its
// fair share, and that the leftover coins always go to the same lines.

import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { allocate } from './allocate';
import { money } from './money';

const abs = (n: bigint): bigint => (n < 0n ? -n : n);
const sum = (values: readonly bigint[]): bigint => values.reduce((a, b) => a + b, 0n);
const amounts = (total: bigint, weights: readonly bigint[]): bigint[] =>
  allocate(money(total, 'LBP'), weights).map((part) => part.amount);

describe('allocate', () => {
  it('never loses or creates a minor unit, and each part is within 1 unit of its exact share', () => {
    const total = fc.bigInt({ min: -(2n ** 80n), max: 2n ** 80n });
    const weights = fc
      .array(fc.bigInt({ min: 0n, max: 2n ** 64n }), { minLength: 1, maxLength: 20 })
      .filter((ws) => sum(ws) > 0n);
    fc.assert(
      fc.property(total, weights, (t, ws) => {
        const parts = allocate(money(t, 'LBP'), ws);
        expect(parts).toHaveLength(ws.length);
        expect(parts.every((part) => part.currency === 'LBP')).toBe(true);
        expect(sum(parts.map((part) => part.amount))).toBe(t);
        const weightSum = sum(ws);
        parts.forEach((part, i) => {
          const weight = ws[i] ?? 0n;
          expect(abs(part.amount * weightSum - t * weight) < weightSum).toBe(true);
        });
      }),
    );
  });

  it('gives the leftover units to the largest remainders, ties to the lower index', () => {
    expect(amounts(100n, [1n, 1n, 1n])).toEqual([34n, 33n, 33n]);
    expect(amounts(5n, [1n, 3n])).toEqual([1n, 4n]);
  });

  it('allocates a negative total as the negation of its absolute value', () => {
    expect(amounts(-100n, [1n, 1n, 1n])).toEqual([-34n, -33n, -33n]);
  });

  it('gives a zero weight nothing', () => {
    expect(amounts(10n, [0n, 1n, 1n])).toEqual([0n, 5n, 5n]);
    expect(amounts(0n, [2n, 1n])).toEqual([0n, 0n]);
  });

  it('rejects an empty list, a negative weight and weights that sum to 0', () => {
    expect(() => amounts(10n, [])).toThrow(RangeError);
    expect(() => amounts(10n, [2n, -1n])).toThrow(RangeError);
    expect(() => amounts(10n, [0n, 0n])).toThrow(RangeError);
  });
});
