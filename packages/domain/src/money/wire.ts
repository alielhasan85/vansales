// Turns amounts into text and back, for sending them between the phone and the server. Large amounts
// don't survive as plain JSON numbers, so they travel as a string of digits, and anything that isn't a
// clean whole number, or is too big for the database, is refused on arrival.

const decimalInteger = /^-?\d+$/;
// Amounts are stored in a Postgres bigint column (int8), so a wider one is rejected here, not at insert.
const int8Min = -(2n ** 63n);
const int8Max = 2n ** 63n - 1n;

/** Parses an ADR-025 wire amount (`^-?\d+$`, int8 range) to bigint; throws `RangeError` otherwise. */
export function parseAmount(wire: string): bigint {
  if (!decimalInteger.test(wire)) {
    throw new RangeError(`Amount must be a decimal-integer string, got "${wire}"`);
  }
  const amount = BigInt(wire);
  if (amount < int8Min || amount > int8Max) {
    throw new RangeError(`Amount is outside the bigint range, got "${wire}"`);
  }
  return amount;
}

/** Formats a bigint amount (minor units) as the ADR-025 decimal-integer wire string. */
export function formatAmount(amount: bigint): string {
  return amount.toString();
}
