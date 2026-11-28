import type { AvailabilityReason } from './booking';

export type ExplanationInput = {
  roomLabel: string;
  start: string;
  end: string;
  isAvailable: boolean;
  reasonCode: AvailabilityReason;
};

export type ExplanationOutput = { explanation: string };
export type ExplanationAdapter = (input: ExplanationInput) => Promise<ExplanationOutput>;

export const SYSTEM_INSTRUCTION =
  'Explain only the supplied deterministic decision in at most two short sentences. Do not invent facts or times and never change Available or Unavailable.';

const REASONS: AvailabilityReason[] = [
  'available', 'invalid_time', 'past_time', 'too_long', 'room_blocked', 'overlap',
];

function fallback(input: Partial<ExplanationInput>): ExplanationOutput {
  const status = input.isAvailable === true ? 'Available' : 'Unavailable';
  const reasonText: Record<AvailabilityReason, string> = {
    available: 'the requested slot passed the booking checks',
    invalid_time: 'the requested time range is invalid',
    past_time: 'the requested start time is not in the future',
    too_long: 'the requested duration exceeds 120 minutes',
    room_blocked: 'the room is blocked',
    overlap: 'the requested time overlaps an existing booking',
  };
  const detail = input.reasonCode && REASONS.includes(input.reasonCode)
    ? reasonText[input.reasonCode]
    : 'the availability explanation could not be generated';
  const label = typeof input.roomLabel === 'string' && input.roomLabel.trim().length > 0
    ? ` for ${input.roomLabel.trim().slice(0, 60)}` : '';
  const times = typeof input.start === 'string' && typeof input.end === 'string'
    ? ` (${input.start}–${input.end})` : '';
  return { explanation: `${status}${label}${times}: ${detail}.` };
}

function validInput(input: ExplanationInput): boolean {
  return typeof input.roomLabel === 'string' && input.roomLabel.trim().length >= 1
    && input.roomLabel.trim().length <= 60
    && typeof input.start === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(input.start)
    && typeof input.end === 'string' && /^(?:([01]\d|2[0-3]):[0-5]\d|24:00)$/.test(input.end)
    && typeof input.isAvailable === 'boolean' && REASONS.includes(input.reasonCode)
    && (input.isAvailable === (input.reasonCode === 'available'));
}

function validOutput(output: ExplanationOutput, input: ExplanationInput): boolean {
  if (!output || typeof output.explanation !== 'string') return false;
  const text = output.explanation.trim();
  if (!text || text.length > 280) return false;
  const sentences = text.split(/[.!?]+/).filter(part => part.trim().length > 0);
  if (sentences.length > 2) return false;
  // Require one canonical leading status; phrases such as "not available" must not
  // be mistaken for a positive decision by a substring check.
  const status = /^(Available|Unavailable)\b/i.exec(text)?.[1].toLowerCase();
  if (!status || (status === 'available') !== input.isAvailable) return false;
  const times = text.match(/\b(?:[01]?\d|2[0-3]):[0-5]\d\b|\b24:00\b/g) ?? [];
  return times.every(time => time === input.start || time === input.end);
}

export async function mockAdapter(input: ExplanationInput): Promise<ExplanationOutput> {
  const detail: Record<AvailabilityReason, string> = {
    available: 'the requested slot passed the booking checks',
    invalid_time: 'the requested time range is invalid',
    past_time: 'the requested start time is not in the future',
    too_long: 'the requested duration exceeds 120 minutes',
    room_blocked: 'the room is blocked',
    overlap: 'the requested time overlaps an existing booking',
  };
  const status = input.isAvailable ? 'Available' : 'Unavailable';
  return { explanation: `${status} for ${input.roomLabel.trim()} (${input.start}–${input.end}): ${detail[input.reasonCode]}.` };
}

export async function explainAvailability(
  input: ExplanationInput,
  adapter: ExplanationAdapter,
  timeoutMs = 800,
): Promise<ExplanationOutput> {
  if (!input || !validInput(input)) return fallback(input ?? {});
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error('explanation timeout')), Math.max(1, timeoutMs));
    });
    const result = await Promise.race([adapter(input), timeout]);
    return validOutput(result, input) ? { explanation: result.explanation.trim() } : fallback(input);
  } catch {
    return fallback(input);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

export const failingMockAdapter: ExplanationAdapter = async () => {
  throw new Error('simulated model failure');
};
