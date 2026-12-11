import { describe, expect, it } from 'vitest';
import { BOOKINGS, checkAvailability } from './booking';

const input = (start: string, durationMinutes: number, roomBlocked = false) => ({
  start, durationMinutes, roomBlocked, now: '09:00',
});

describe('Smart Campus Week 12 contract', () => {
  it('T1 SC1 SC2: a future free interval is available', () => {
    expect(checkAvailability(input('11:30', 60))).toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });
  it('T2 SC3: overlap with B1 is unavailable', () => {
    expect(checkAvailability(input('10:30', 60))).toMatchObject({ isAvailable: false, reasonCode: 'overlap' });
  });
  it('T3 SC4: blocked room is unavailable', () => {
    expect(checkAvailability(input('11:30', 60, true))).toMatchObject({ isAvailable: false, reasonCode: 'room_blocked' });
  });
  it('T4 SC2 SC6: zero duration is invalid_time', () => {
    expect(checkAvailability(input('11:30', 0))).toMatchObject({ isAvailable: false, reasonCode: 'invalid_time' });
  });
  it('T5 SC2 SC6: 121 minutes is too_long', () => {
    expect(checkAvailability(input('11:30', 121))).toMatchObject({ isAvailable: false, reasonCode: 'too_long' });
  });
  it('C3: 121 minutes is too_long and explains the limit and next step', () => {
    const result = checkAvailability(input('11:30', 121));
    expect(result.reasonCode).toBe('too_long');
    expect(result.message).toBe('121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less.');
  });
  it('C2: 120 minutes remains available after the feedback change', () => {
    expect(checkAvailability(input('11:30', 120)).reasonCode).toBe('available');
  });
  it('T6 SC1 SC6: start at 08:00 is past_time', () => {
    expect(checkAvailability(input('08:00', 30))).toMatchObject({ isAvailable: false, reasonCode: 'past_time' });
  });
  it('T7 SC3: interval ending when B2 starts is available', () => {
    expect(checkAvailability(input('13:00', 60))).toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });
  it('T8 SC5: checks do not change the fixed B1 and B2 bookings', () => {
    const before = structuredClone(BOOKINGS);
    for (const request of [input('11:30', 60), input('10:30', 60), input('11:30', 60, true), input('11:30', 0), input('11:30', 121), input('08:00', 30), input('13:00', 60)]) {
      checkAvailability(request);
    }
    expect(BOOKINGS).toEqual(before);
    expect(BOOKINGS.map(({ id, start, end }) => [id, start, end])).toEqual([
      ['B1', 600, 660], ['B2', 840, 900],
    ]);
  });
  it('SC2: the exact maximum duration is accepted in a free interval', () => {
    expect(checkAvailability(input('11:00', 120))).toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });
  it('SC6: a fractional duration is invalid_time', () => {
    expect(checkAvailability(input('11:30', 30.5)).reasonCode).toBe('invalid_time');
  });
  it('SC6: malformed time is invalid_time', () => {
    expect(checkAvailability(input('25:00', 30)).reasonCode).toBe('invalid_time');
  });
  it('SC3: a request that only touches the start of B2 is available', () => {
    expect(checkAvailability(input('13:00', 60)).reasonCode).toBe('available');
  });
});
