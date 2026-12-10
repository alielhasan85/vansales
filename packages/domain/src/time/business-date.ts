// Works out which working day a moment belongs to, using the company's own time zone (Beirut for Naya
// Farms). A sale made at 1 a.m. in Beirut belongs to that Beirut day, even though the universal clock the
// server keeps (UTC) still shows the day before.

const usDate = /^(\d{2})\/(\d{2})\/(\d{4})$/;

/** Reorders an `MM/DD/YYYY` date to `YYYY-MM-DD`; throws `RangeError` on any other shape. */
export function fromUsDate(formatted: string): string {
  if (!usDate.test(formatted)) throw new RangeError(`Expected MM/DD/YYYY, got "${formatted}"`);
  return formatted.replace(usDate, '$3-$1-$2');
}

/** The tenant business date (`YYYY-MM-DD`) of a UTC instant in an IANA time zone (ADR-010). */
export function businessDate(instant: Date, timeZone: string): string {
  // Plain format(), not formatToParts or numberingSystem: Hermes doesn't document either. en-US
  // gives Latin digits as MM/DD/YYYY. An unknown zone makes Intl throw RangeError.
  const formatted = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(instant);
  return fromUsDate(formatted);
}
