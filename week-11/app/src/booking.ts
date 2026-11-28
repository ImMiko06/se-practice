export type Interval = { start: number; end: number };

export type BookingRequest = {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: Interval[];
};

type BookingInput = {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: { start: number; end: number }[];
};

function isValidRequest({ start, end, now }: Pick<BookingInput, 'start' | 'end' | 'now'>): boolean {
  return Number.isInteger(start) && Number.isInteger(end) && Number.isInteger(now)
    && 0 <= start && start < end && end <= 1440 && start > now && end - start <= 120;
}

function hasOverlap(start: number, end: number, bookings: BookingInput['bookings']): boolean {
  return bookings.some(booking => start < booking.end && end > booking.start);
}

export type AvailabilityReason =
  | 'available'
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap';

export function availabilityReason(request: BookingInput): AvailabilityReason {
  const { start, end, now, blocked, bookings } = request;
  if (!(Number.isInteger(start) && Number.isInteger(end) && Number.isInteger(now)
    && 0 <= start && start < end && end <= 1440)) return 'invalid_time';
  if (!(start > now)) return 'past_time';
  if (end - start > 120) return 'too_long';
  if (blocked) return 'room_blocked';
  if (hasOverlap(start, end, bookings)) return 'overlap';
  return 'available';
}

export function canBook(request: BookingInput): boolean {
  return availabilityReason(request) === 'available';
}
