// Checks the basic money type: amounts add, subtract and multiply exactly even when they are huge, a
// malformed currency code is refused, and dollars and pounds can never be added together by accident.

import { describe, expect, it } from 'vitest';
import { add, money, multiply, subtract } from './money';

describe('money', () => {
  it('keeps the amount and currency it is given', () => {
    expect(money(-150n, 'USD')).toEqual({ amount: -150n, currency: 'USD' });
  });

  it('rejects a currency that is not three upper-case letters', () => {
    expect(() => money(1n, 'usd')).toThrow(RangeError);
    expect(() => money(1n, 'US')).toThrow(RangeError);
  });
});

describe('add and subtract', () => {
  it('add and subtract amounts in the same currency exactly, above 2^53 included', () => {
    const big = 2n ** 60n;
    expect(add(money(big, 'LBP'), money(1n, 'LBP'))).toEqual(money(big + 1n, 'LBP'));
    expect(subtract(money(100n, 'USD'), money(250n, 'USD'))).toEqual(money(-150n, 'USD'));
  });

  it('throw when the currencies differ: crossing them needs an explicit fx conversion', () => {
    expect(() => add(money(100n, 'USD'), money(100n, 'LBP'))).toThrow(RangeError);
    expect(() => subtract(money(100n, 'USD'), money(100n, 'LBP'))).toThrow(RangeError);
  });
});

describe('multiply', () => {
  it('multiplies by an integer quantity and keeps the currency', () => {
    expect(multiply(money(125n, 'USD'), 3n)).toEqual(money(375n, 'USD'));
    expect(multiply(money(125n, 'USD'), -2n)).toEqual(money(-250n, 'USD'));
  });
});
