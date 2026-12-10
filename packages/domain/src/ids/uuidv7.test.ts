// Checks that IDs come out in the standard format, sort in the order they were made, put the time and the
// random part exactly where the standard says, and that a bad time or the wrong number of random bytes is
// refused.

import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { uuidv7 } from './uuidv7';

const unixMs = fc.bigInt({ min: 0n, max: 2n ** 48n - 1n }).map(Number);
const randomBytes = fc.uint8Array({ minLength: 10, maxLength: 10 });
const bytes = (length: number, fill = 0): Uint8Array => new Uint8Array(length).fill(fill);

describe('uuidv7 (RFC 9562)', () => {
  it('sorts, as strings, in the order the times increase', () => {
    fc.assert(
      fc.property(unixMs, unixMs, randomBytes, randomBytes, (t1, t2, a, b) => {
        fc.pre(t1 !== t2);
        const [early, late] = t1 < t2 ? [t1, t2] : [t2, t1];
        expect(uuidv7(early, a) < uuidv7(late, b)).toBe(true);
      }),
    );
  });

  it('writes lowercase hex with version 7 and variant 10', () => {
    const format = /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
    fc.assert(
      fc.property(unixMs, randomBytes, (t, random) => {
        expect(uuidv7(t, random)).toMatch(format);
      }),
    );
  });

  it('puts the 48-bit big-endian timestamp first and the random bits after it', () => {
    expect(uuidv7(0x0123456789ab, bytes(10))).toBe('01234567-89ab-7000-8000-000000000000');
    expect(uuidv7(2 ** 48 - 1, bytes(10, 0xff))).toBe('ffffffff-ffff-7fff-bfff-ffffffffffff');
  });

  it('rejects a time outside [0, 2^48) or not an integer, and a byte count other than 10', () => {
    for (const t of [-1, 1.5, 2 ** 48, Number.NaN]) {
      expect(() => uuidv7(t, bytes(10))).toThrow(RangeError);
    }
    expect(() => uuidv7(0, bytes(9))).toThrow(RangeError);
    expect(() => uuidv7(0, bytes(11))).toThrow(RangeError);
  });
});
