// Checks that an amount sent as text comes back exactly the same, huge and negative ones included, and
// that malformed or oversized text is refused.

import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { formatAmount, parseAmount } from './wire';

const int8Min = -(2n ** 63n);
const int8Max = 2n ** 63n - 1n;

describe('wire amount (ADR-025)', () => {
  it('round-trips bigint → string → bigint unchanged', () => {
    fc.assert(
      fc.property(fc.bigInt({ min: int8Min, max: int8Max }), (amount) => {
        expect(parseAmount(formatAmount(amount))).toBe(amount);
      }),
    );
  });

  it('round-trips negatives and values above 2^53', () => {
    for (const amount of [2n ** 53n + 1n, int8Min, int8Max, 0n]) {
      expect(parseAmount(formatAmount(amount))).toBe(amount);
    }
    expect(formatAmount(2n ** 53n + 1n)).toBe('9007199254740993');
    expect(parseAmount('-9223372036854775808')).toBe(-(2n ** 63n));
  });

  it('rejects any string that is not a decimal integer', () => {
    for (const wire of ['1.5', '1e3', '', ' 1', '1 ', '+1', '-', '0x10', '1\n', '١٢']) {
      expect(() => parseAmount(wire)).toThrow(RangeError);
    }
  });

  it('rejects an amount outside the Postgres bigint range', () => {
    for (const amount of [int8Max + 1n, int8Min - 1n, 10n ** 20n]) {
      expect(() => parseAmount(formatAmount(amount))).toThrow(RangeError);
    }
  });
});
