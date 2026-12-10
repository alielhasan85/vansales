// Proves that currency conversion never gains or loses money by mistake. Fixed examples check that an
// amount exactly halfway rounds away from zero, for sales and refunds alike. Thousands of random amounts
// and rates are checked against the exact math, and bad exchange rates and unknown currencies must be
// refused.

import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { convert, minorUnits, parseFxRate } from './fx';
import { money } from './money';

const lbpPerUsd = { document: 'LBP', base: 'USD' } as const;
const usdPerLbp = { document: 'USD', base: 'LBP' } as const;
const abs = (n: bigint): bigint => (n < 0n ? -n : n);
// ADR-028, written out here so the property test doesn't trust the parser it checks.
const rateFormat = /^(0|[1-9]\d{0,11})(\.\d{1,10})?$/;

// The exact rate as a fraction, split from the string without parseFxRate.
function exactRate(wire: string): { num: bigint; den: bigint } {
  const [integer = '', fraction = ''] = wire.split('.');
  return { num: BigInt(integer + fraction), den: 10n ** BigInt(fraction.length) };
}

describe('minorUnits (ADR-027)', () => {
  it('gives USD 2 digits and LBP 0', () => {
    expect(minorUnits('USD')).toBe(2);
    expect(minorUnits('LBP')).toBe(0);
  });

  it('throws for a currency missing from the table', () => {
    expect(() => minorUnits('EUR')).toThrow(RangeError);
  });
});

describe('parseFxRate (ADR-028)', () => {
  it('parses a rate exactly, trailing zeros and the edge widths included', () => {
    expect(parseFxRate('89500')).toEqual({ units: 89500n, scale: 0n });
    expect(parseFxRate('89500.0000000000')).toEqual({ units: 895000000000000n, scale: 10n });
    expect(parseFxRate('0.0000000001')).toEqual({ units: 1n, scale: 10n });
    expect(parseFxRate('999999999999.9999999999')).toEqual({
      units: 9999999999999999999999n,
      scale: 10n,
    });
  });

  it('rejects a rate that is not a positive decimal within 12 integer digits and 10 decimals', () => {
    const tooWide = ['1'.repeat(13), `1.${'1'.repeat(11)}`];
    const malformed = ['0', '-1', '1e3', '', ' 1', '0.0', '01', '1.', '.5', '+1', '1,5', '١٢'];
    for (const wire of [...malformed, ...tooWide]) {
      expect(() => parseFxRate(wire)).toThrow(RangeError);
    }
  });
});

describe('convert (ADR-027)', () => {
  it('rounds a tie half away from zero in both directions and for both signs', () => {
    const rate = parseFxRate('89000');
    expect(convert(money(445n, 'LBP'), lbpPerUsd, rate)).toEqual(money(1n, 'USD'));
    expect(convert(money(-445n, 'LBP'), lbpPerUsd, rate)).toEqual(money(-1n, 'USD'));
    expect(convert(money(1n, 'USD'), lbpPerUsd, parseFxRate('150'))).toEqual(money(2n, 'LBP'));
    expect(convert(money(-1n, 'USD'), lbpPerUsd, parseFxRate('150'))).toEqual(money(-2n, 'LBP'));
  });

  it('rounds to the nearest unit off a tie', () => {
    const rate = parseFxRate('89000');
    expect(convert(money(444n, 'LBP'), lbpPerUsd, rate)).toEqual(money(0n, 'USD'));
    expect(convert(money(-446n, 'LBP'), lbpPerUsd, rate)).toEqual(money(-1n, 'USD'));
    expect(convert(money(10000n, 'USD'), lbpPerUsd, parseFxRate('89500.5'))).toEqual(
      money(8950050n, 'LBP'),
    );
  });

  it('is within half a minor unit of the exact value, a tie going away from zero', () => {
    const rate = fc.stringMatching(rateFormat).filter((wire) => exactRate(wire).num > 0n);
    fc.assert(
      fc.property(
        fc.bigInt({ min: -(2n ** 70n), max: 2n ** 70n }),
        rate,
        fc.constantFrom(lbpPerUsd, usdPerLbp),
        fc.boolean(),
        (amount, wire, pair, fromDocument) => {
          const { num: rateNum, den: rateDen } = exactRate(wire);
          const from = fromDocument ? pair.document : pair.base;
          const to = fromDocument ? pair.base : pair.document;
          const fromScale = 10n ** BigInt(minorUnits(from));
          const toScale = 10n ** BigInt(minorUnits(to));
          // Exact target minor units = num / den.
          const num = fromDocument ? amount * toScale * rateDen : amount * toScale * rateNum;
          const den = fromDocument ? fromScale * rateNum : fromScale * rateDen;

          const result = convert(money(amount, from), pair, parseFxRate(wire));
          expect(result.currency).toBe(to);
          const gap = 2n * abs(result.amount * den - num);
          expect(gap <= den).toBe(true);
          if (gap === den) expect(abs(result.amount * den) > abs(num)).toBe(true);
        },
      ),
    );
  });

  it('sends every tie away from zero, for amounts beyond 2^53', () => {
    // At these rates an amount converts to exactly half of itself, so every odd amount is a tie.
    const halving = [
      { pair: lbpPerUsd, fromDocument: true, wire: '200' },
      { pair: lbpPerUsd, fromDocument: false, wire: '50' },
      { pair: usdPerLbp, fromDocument: true, wire: '0.02' },
      { pair: usdPerLbp, fromDocument: false, wire: '0.005' },
    ];
    fc.assert(
      fc.property(
        fc.bigInt({ min: -(2n ** 69n), max: 2n ** 69n }),
        fc.constantFrom(...halving),
        (half, { pair, fromDocument, wire }) => {
          const odd = 2n * half + 1n;
          const from = fromDocument ? pair.document : pair.base;
          const result = convert(money(odd, from), pair, parseFxRate(wire));
          expect(result.amount).toBe(odd > 0n ? half + 1n : half);
        },
      ),
    );
  });

  it('returns the amount unchanged for a same-currency pair at rate 1, and throws at any other rate', () => {
    const usdBase = { document: 'USD', base: 'USD' };
    expect(convert(money(-12345n, 'USD'), usdBase, parseFxRate('1.00'))).toEqual(
      money(-12345n, 'USD'),
    );
    expect(() => convert(money(1n, 'USD'), usdBase, parseFxRate('1.5'))).toThrow(RangeError);
  });

  it('throws for a currency missing from the table or an amount outside the pair', () => {
    const rate = parseFxRate('89500');
    expect(() => convert(money(1n, 'LBP'), { document: 'LBP', base: 'EUR' }, rate)).toThrow(
      RangeError,
    );
    expect(() => convert(money(1n, 'USD'), { document: 'EUR', base: 'USD' }, rate)).toThrow(
      RangeError,
    );
    expect(() => convert(money(1n, 'EUR'), lbpPerUsd, rate)).toThrow(RangeError);
  });

  it('throws for a hand-built rate that parseFxRate would not produce', () => {
    for (const rate of [
      { units: 0n, scale: 0n },
      { units: -1n, scale: 0n },
      { units: 1n, scale: -1n },
      { units: 1n, scale: 11n },
      { units: 10n ** 12n, scale: 0n },
      { units: 10n ** 22n, scale: 10n },
    ]) {
      expect(() => convert(money(1n, 'USD'), lbpPerUsd, rate)).toThrow(RangeError);
    }
    const widest = parseFxRate('999999999999.9999999999');
    expect(convert(money(1n, 'USD'), lbpPerUsd, widest)).toEqual(money(10000000000n, 'LBP'));
  });
});
