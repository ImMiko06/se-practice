import { describe, expect, it } from 'vitest';
import { BOOKINGS, checkAvailability } from './booking';

const input = (start: string, durationMinutes: number, roomBlocked = false) => ({
  now: '09:00', start, durationMinutes, roomBlocked,
});

describe('SIS 06 common contract T1-T8', () => {
  it('T1 normal future free slot is available', () => {
    expect(checkAvailability(input('11:30', 60)).reasonCode).toBe('available');
  });
  it('T2 boundary duration of exactly 120 is available', () => {
    expect(checkAvailability(input('11:30', 120)).reasonCode).toBe('available');
  });
  it('T3 boundary duration 121 gives actionable too-long feedback', () => {
    const result = checkAvailability(input('11:30', 121));
    expect(result.reasonCode).toBe('too_long');
    expect(result.message).toContain('121');
    expect(result.message).toContain('120');
    expect(result.message).toMatch(/shorter|reduce|choose|select/i);
  });
  it('T4 invalid zero duration is rejected', () => {
    expect(checkAvailability(input('11:30', 0)).reasonCode).toBe('invalid_time');
  });
  it('T5 ordinary request crossing 24:00 is rejected', () => {
    expect(checkAvailability(input('23:30', 60)).reasonCode).toBe('invalid_time');
  });
  it('T6 repeated check does not mutate fixed bookings', () => {
    const before = structuredClone(BOOKINGS);
    expect(checkAvailability(input('11:30', 60)).reasonCode).toBe('available');
    expect(checkAvailability(input('11:30', 60)).reasonCode).toBe('available');
    expect(BOOKINGS).toEqual(before);
  });
  it('T7 overlap with B1 returns overlap', () => {
    expect(checkAvailability(input('10:30', 60)).reasonCode).toBe('overlap');
  });
  it('T8 duration limit takes precedence over crossing 24:00', () => {
    expect(checkAvailability(input('23:00', 121)).reasonCode).toBe('too_long');
  });
  it('T9 a blocked room is unavailable', () => {
    expect(checkAvailability(input('11:30', 60, true)).reasonCode).toBe('room_blocked');
  });
});
