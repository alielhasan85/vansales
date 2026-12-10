// Creates the unique ID of every record. The phone has to create IDs offline without asking the server,
// and IDs made later sort after earlier ones, which keeps the database fast. The time and the random
// bytes are passed in, so the same input always gives the same ID.

const maxUnixMs = 2 ** 48;
const randomByteCount = 10;

/** Builds an RFC 9562 UUIDv7 from a Unix-ms time and 10 random bytes (74 bits used); sorts by time. */
export function uuidv7(unixMs: number, random: Uint8Array): string {
  // The clock and the bytes are arguments: the domain is pure (ADR-003). Callers pass Date.now()
  // and crypto.getRandomValues(new Uint8Array(10)).
  if (!Number.isSafeInteger(unixMs) || unixMs < 0 || unixMs >= maxUnixMs) {
    throw new RangeError(`unixMs must be an integer in [0, 2^48), got ${String(unixMs)}`);
  }
  if (random.length !== randomByteCount) {
    throw new RangeError(
      `Need ${String(randomByteCount)} random bytes, got ${String(random.length)}`,
    );
  }

  const bytes = new Uint8Array(16);
  const view = new DataView(bytes.buffer);
  // 48-bit big-endian timestamp, split by division: bit shifts truncate to 32 bits.
  view.setUint16(0, Math.floor(unixMs / 2 ** 32));
  view.setUint32(2, unixMs % 2 ** 32);
  bytes.set(random, 6);
  view.setUint8(6, 0x70 | (view.getUint8(6) & 0x0f)); // version 7, then 4 random bits
  view.setUint8(8, 0x80 | (view.getUint8(8) & 0x3f)); // variant 10, then 6 random bits

  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    hex.slice(12, 16),
    hex.slice(16, 20),
    hex.slice(20),
  ].join('-');
}
