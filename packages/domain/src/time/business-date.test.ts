import { describe, expect, it } from 'vitest';
import { businessDate, fromUsDate } from './business-date';

const beirut = (iso: string): string => businessDate(new Date(iso), 'Asia/Beirut');

describe('businessDate (ADR-010)', () => {
  it('puts 23:30 UTC on the next Beirut day in winter (UTC+2) and summer (UTC+3)', () => {
    expect(beirut('2026-01-15T23:30:00Z')).toBe('2026-01-16');
    expect(beirut('2026-07-15T23:30:00Z')).toBe('2026-07-16');
  });

  it('changes day at Beirut midnight, not UTC midnight', () => {
    expect(beirut('2026-01-15T21:59:59Z')).toBe('2026-01-15');
    expect(beirut('2026-01-15T22:00:00Z')).toBe('2026-01-16');
    expect(beirut('2026-07-15T20:59:59Z')).toBe('2026-07-15');
    expect(beirut('2026-07-15T21:00:00Z')).toBe('2026-07-16');
  });

  it('uses the zone it is given, never the host zone', () => {
    expect(businessDate(new Date('2026-01-15T23:30:00Z'), 'UTC')).toBe('2026-01-15');
  });

  it('throws on an unknown time zone', () => {
    expect(() => businessDate(new Date('2026-01-15T23:30:00Z'), 'Mars/Olympus')).toThrow(
      RangeError,
    );
  });
});

describe('fromUsDate', () => {
  it('reorders MM/DD/YYYY to YYYY-MM-DD', () => {
    expect(fromUsDate('01/16/2026')).toBe('2026-01-16');
  });

  it('throws on any other shape', () => {
    expect(() => fromUsDate('2026-01-16')).toThrow(RangeError);
  });
});
