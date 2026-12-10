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
