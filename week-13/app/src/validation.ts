export type AvailabilityInput = {
  start: string;
  durationMinutes: number;
  roomBlocked: boolean;
  now: string;
};

export function parseTime(value: string): number | null {
  const match = /^(\d{2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return null;
  return hours * 60 + minutes;
}

export function hasValidTimeAndDuration(input: AvailabilityInput): boolean {
  const start = parseTime(input.start);
  const now = parseTime(input.now);
  if (start === null || now === null || !Number.isInteger(input.durationMinutes) || input.durationMinutes <= 0) {
    return false;
  }
  return start + input.durationMinutes <= 24 * 60;
}
