import { hasValidTimeAndDuration, parseTime, type AvailabilityInput } from './validation';

export type Booking = Readonly<{ id: string; start: number; end: number }>;

export const BOOKINGS: readonly Booking[] = Object.freeze([
  Object.freeze({ id: 'B1', start: 10 * 60, end: 11 * 60 }),
  Object.freeze({ id: 'B2', start: 14 * 60, end: 15 * 60 }),
]);

export type ReasonCode = 'invalid_time' | 'past_time' | 'too_long' | 'room_blocked' | 'overlap' | 'available';
export type AvailabilityReason = ReasonCode;
export type AvailabilityResult = { isAvailable: boolean; reasonCode: ReasonCode; message: string };

const messages: Record<ReasonCode, string> = {
  invalid_time: 'Enter a valid start time and a positive whole-minute duration that ends by 24:00.',
  past_time: 'Choose a start time later than now.',
  too_long: 'The requested booking exceeds the 120-minute limit.',
  room_blocked: 'Room A-101 is blocked.',
  overlap: 'The requested time overlaps an existing booking.',
  available: 'Room A-101 is available for the requested time.',
};

export function checkAvailability(input: AvailabilityInput, bookings: readonly Booking[] = BOOKINGS): AvailabilityResult {
  const start = parseTime(input.start);
  const now = parseTime(input.now);
  if (!hasValidTimeAndDuration(input) || start === null || now === null) {
    return { isAvailable: false, reasonCode: 'invalid_time', message: messages.invalid_time };
  }
  if (start <= now) return { isAvailable: false, reasonCode: 'past_time', message: messages.past_time };
  if (input.durationMinutes > 120) {
    return {
      isAvailable: false,
      reasonCode: 'too_long',
      message: `The requested ${input.durationMinutes}-minute booking exceeds the 120-minute limit. Choose a shorter duration and try again.`,
    };
  }
  if (start + input.durationMinutes > 24 * 60) {
    return { isAvailable: false, reasonCode: 'invalid_time', message: messages.invalid_time };
  }
  if (input.roomBlocked) return { isAvailable: false, reasonCode: 'room_blocked', message: messages.room_blocked };

  const end = start + input.durationMinutes;
  const conflict = bookings.some(booking => start < booking.end && end > booking.start);
  if (conflict) return { isAvailable: false, reasonCode: 'overlap', message: messages.overlap };
  return { isAvailable: true, reasonCode: 'available', message: messages.available };
}

// Compatibility adapter used by the retained Week 11 explanation tests.
export function availabilityReason(input: { start: number; end: number; now: number; blocked: boolean; bookings: readonly { start: number; end: number }[] }): ReasonCode {
  const asTime = (value: number) => `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`;
  return checkAvailability({ start: asTime(input.start), durationMinutes: input.end - input.start,
    roomBlocked: input.blocked, now: asTime(input.now) }, input.bookings.map((booking, index) => ({ ...booking, id: `B${index + 1}` }))).reasonCode;
}

// Keep the Week 11 public helper available so its original test suite remains unchanged.
export function canBook(input: { start: number; end: number; now: number; blocked: boolean; bookings: readonly { start: number; end: number }[] }): boolean {
  return availabilityReason(input) === 'available';
}
