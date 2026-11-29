import { useState } from 'react';
import { availabilityReason, canBook } from './booking';
import { explainAvailability, failingMockAdapter, mockAdapter, type ExplanationOutput } from './explain';

// Starter for students with no Week 06 project. The availability decision lives INSIDE this
// component on purpose: Task 1 of Practice #07 is to extract it into src/booking.ts as
// canBook({ start, end, now, blocked, bookings }) without changing what the page does.

type Interval = { start: number; end: number };
type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };

const ROOMS: Room[] = [
  { id: 'a101', name: 'Room A-101', blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'b204', name: 'Room B-204', blocked: false, bookings: [] },
];

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};
const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

export default function App() {
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const [error, setError] = useState('');
  const [explanation, setExplanation] = useState<ExplanationOutput | null>(null);
  const [showingFallback, setShowingFallback] = useState(false);
  const [explaining, setExplaining] = useState(false);

  const room = ROOMS.find(r => r.id === roomId)!;

  function check() {
    setResult(null);
    if (!start || !now || (!end && !endOfDay)) {
      setError('Fill in the current time, the start and the end.');
      return;
    }
    const s = toMinutes(start);
    const e = endOfDay ? 1440 : toMinutes(end);
    const n = toMinutes(now);
    if (!(s < e)) {
      setError('The end time must be after the start time.');
    } else {
      setError('');
    }

    const ok = canBook({ start: s, end: e, now: n, blocked, bookings: room.bookings });
    setResult(ok);
  }

  function clearFeedback() {
    setResult(null);
    setError('');
    setExplanation(null);
    setShowingFallback(false);
  }

  async function explain(simulateFailure = false) {
    if (!start || !now || (!end && !endOfDay)) {
      setError('Fill in the current time, the start and the end.');
      setExplanation(null);
      return;
    }
    const request = {
      start: toMinutes(start), end: endOfDay ? 1440 : toMinutes(end), now: toMinutes(now),
      blocked, bookings: room.bookings,
    };
    const isAvailable = canBook(request);
    const reasonCode = availabilityReason(request);
    setResult(isAvailable);
    setError('');
    setExplaining(true);
    const input = { roomLabel: room.name, start, end: endOfDay ? '24:00' : end, isAvailable, reasonCode };
    const adapter = simulateFailure ? failingMockAdapter : mockAdapter;
    const output = await explainAvailability(input, adapter, 800);
    setExplanation(output);
    setShowingFallback(simulateFailure);
    setExplaining(false);
  }

  function reportMissingInput() {
    setResult(null);
    setError('Fill in the current time, the start and the end.');
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <form onSubmit={event => { event.preventDefault(); check(); }} onInvalidCapture={reportMissingInput}>
      <div className="row">
        <label>Room
          <select value={roomId} onChange={e => { setRoomId(e.target.value); clearFeedback(); }}>
            {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </label>
        <label>Current time<input type="time" required value={now} onChange={e => { setNow(e.target.value); clearFeedback(); }} /></label>
        <label>Start<input type="time" required value={start} onChange={e => { setStart(e.target.value); clearFeedback(); }} /></label>
        <label>End<input type="time" required={!endOfDay} value={end} disabled={endOfDay} onChange={e => { setEnd(e.target.value); clearFeedback(); }} /></label>
        <label className="inline"><input type="checkbox" checked={endOfDay} onChange={e => { setEndOfDay(e.target.checked); clearFeedback(); }} /> Ends at 24:00</label>
        <label className="inline"><input type="checkbox" checked={blocked} onChange={e => { setBlocked(e.target.checked); clearFeedback(); }} /> Room blocked</label>
      </div>
      <button type="submit">Check availability</button>
      </form>
      <div className="explanation-actions">
        <button type="button" onClick={() => { void explain(); }}>Explain availability</button>
        <button type="button" className="secondary" onClick={() => { void explain(true); }}>Simulate model failure (demo)</button>
      </div>
      {error && <p className="error">{error}</p>}
      {result !== null && (
        <p className={`result ${result ? 'available' : 'unavailable'}`}>{result ? 'Available' : 'Unavailable'}</p>
      )}
      {explaining && <p role="status">Preparing explanation…</p>}
      {explanation && (
        <section className="generated-explanation" aria-live="polite">
          <strong>{showingFallback ? 'Generated fallback explanation (mock failure, not a booking decision)' : 'Generated explanation (mock, not a booking decision)'}</strong>
          <p>{explanation.explanation}</p>
        </section>
      )}
      <h2>Existing bookings</h2>
      <ul>{room.bookings.length ? room.bookings.map((b, i) => <li key={i}>{fmt(b.start)}–{fmt(b.end)}</li>) : <li>none</li>}</ul>
    </main>
  );
}
