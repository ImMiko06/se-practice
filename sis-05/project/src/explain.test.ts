import { describe, expect, it } from 'vitest';
import { availabilityReason } from './booking';
import {
  explainAvailability, failingMockAdapter, mockAdapter, type ExplanationInput,
} from './explain';

const base: ExplanationInput = {
  roomLabel: 'Room A-101', start: '11:00', end: '12:00',
  isAvailable: true, reasonCode: 'available',
};

describe('explanation contract', () => {
  it('E1: explains a deterministic available result', async () => {
    expect(await explainAvailability(base, mockAdapter)).toEqual({
      explanation: 'Available for Room A-101 (11:00–12:00): the requested slot passed the booking checks.',
    });
  });
  it('E2: explains an overlap without changing the decision', async () => {
    const input = { ...base, isAvailable: false, reasonCode: 'overlap' as const };
    expect(availabilityReason({ start: 660, end: 720, now: 500, blocked: false, bookings: [{ start: 600, end: 680 }] })).toBe('overlap');
    expect((await explainAvailability(input, mockAdapter)).explanation).toContain('Unavailable');
    expect((await explainAvailability(input, mockAdapter)).explanation).toContain('overlaps an existing booking');
  });
  it('E3: explains a blocked room', async () => {
    const input = { ...base, isAvailable: false, reasonCode: 'room_blocked' as const };
    expect(availabilityReason({ start: 660, end: 720, now: 500, blocked: true, bookings: [] })).toBe('room_blocked');
    expect((await explainAvailability(input, mockAdapter)).explanation).toContain('room is blocked');
  });
  it('E4: invalid time uses a safe deterministic fallback', async () => {
    const input = { ...base, end: '10:00', isAvailable: false, reasonCode: 'invalid_time' as const };
    expect(availabilityReason({ start: 700, end: 600, now: 500, blocked: false, bookings: [] })).toBe('invalid_time');
    expect((await explainAvailability(input, mockAdapter)).explanation).toContain('time range is invalid');
  });
  it('E5: a past request has the past_time reason', async () => {
    const input = { ...base, isAvailable: false, reasonCode: 'past_time' as const };
    expect(availabilityReason({ start: 400, end: 450, now: 500, blocked: false, bookings: [] })).toBe('past_time');
    expect((await explainAvailability(input, mockAdapter)).explanation).toContain('not in the future');
  });
  it('E6: rejects empty room label and falls back consistently', async () => {
    const input = { ...base, roomLabel: '   ' };
    expect((await explainAvailability(input, mockAdapter)).explanation).toBe('Available (11:00–12:00): the requested slot passed the booking checks.');
  });
  it('E7: rejects labels longer than 60 characters', async () => {
    const input = { ...base, roomLabel: 'R'.repeat(61) };
    expect((await explainAvailability(input, mockAdapter)).explanation.length).toBeLessThanOrEqual(280);
    expect((await explainAvailability(input, mockAdapter)).explanation).not.toContain('R'.repeat(61));
  });
  it('E8: times out a slow adapter and returns fallback', async () => {
    const slow = () => new Promise<{ explanation: string }>(() => undefined);
    const result = await explainAvailability(base, slow, 5);
    expect(result.explanation).toContain('Available');
    expect(result.explanation).toContain('passed the booking checks');
  });
  it('E9: adapter failure returns a safe fallback', async () => {
    const input = { ...base, isAvailable: false, reasonCode: 'overlap' as const };
    expect((await explainAvailability(input, failingMockAdapter)).explanation).toContain('Unavailable');
  });
  it('F2: rejects an answer that contradicts status or invents a time', async () => {
    const contradictory = async () => ({ explanation: 'Unavailable for Room A-101 at 11:00.' });
    const ambiguous = async () => ({ explanation: 'Not available for Room A-101 at 11:00.' });
    const inventedTime = async () => ({ explanation: 'Available for Room A-101 at 14:00.' });
    expect((await explainAvailability(base, contradictory)).explanation).toContain('Available');
    expect((await explainAvailability(base, ambiguous)).explanation).toContain('11:00–12:00');
    expect((await explainAvailability(base, inventedTime)).explanation).toContain('11:00–12:00');
  });
  it('V1 F2: rejects extra unsupported booking details', async () => {
    const invented = async () => ({ explanation: 'Available for Room A-101: your booking includes free parking for four guests.' });
    expect((await explainAvailability(base, invented)).explanation).toBe(
      'Available for Room A-101 (11:00–12:00): the requested slot passed the booking checks.',
    );
  });
  it('V2 F2: invalid reason/result pairs use a neutral consistent fallback', async () => {
    const inconsistent = { ...base, reasonCode: 'overlap' as const };
    const result = await explainAvailability(inconsistent, mockAdapter);
    expect(result.explanation).toBe('Available for Room A-101 (11:00–12:00): the supplied explanation data did not pass validation.');
  });
  it('R2: malformed oversized times are not echoed in the fallback', async () => {
    const input = { ...base, start: 'X'.repeat(5000) };
    const result = await explainAvailability(input, mockAdapter);
    expect(result.explanation.length).toBeLessThanOrEqual(280);
    expect(result.explanation).not.toContain('X'.repeat(100));
  });
});
