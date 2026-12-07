import { useState } from 'react';
import { BOOKINGS, checkAvailability, type AvailabilityResult } from './booking';

function formatTime(value: number): string {
  if (value === 1440) return '24:00';
  return `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`;
}

export default function App() {
  const [start, setStart] = useState('11:30');
  const [duration, setDuration] = useState('60');
  const [blocked, setBlocked] = useState(false);
  const [now, setNow] = useState('09:00');
  const [result, setResult] = useState<AvailabilityResult | null>(null);

  function check(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const numericDuration = duration.trim() === '' ? Number.NaN : Number(duration);
    setResult(checkAvailability({ start, durationMinutes: numericDuration, roomBlocked: blocked, now }));
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <p className="intro">Check a fictional booking for Room A-101. Existing bookings stay unchanged.</p>
      <form onSubmit={check}>
        <div className="row">
          <label>Room
            <select value="a101" disabled aria-label="Room">
              <option value="a101">Room A-101</option>
            </select>
          </label>
          <label>Current time
            <input type="time" required value={now} onChange={event => { setNow(event.target.value); setResult(null); }} />
          </label>
          <label>Start
            <input type="time" required value={start} onChange={event => { setStart(event.target.value); setResult(null); }} />
          </label>
          <label>Duration (minutes)
            <input type="number" required min="1" step="1" value={duration} onChange={event => { setDuration(event.target.value); setResult(null); }} />
          </label>
          <label className="inline"><input type="checkbox" checked={blocked} onChange={event => { setBlocked(event.target.checked); setResult(null); }} /> Room blocked</label>
        </div>
        <button type="submit">Check availability</button>
      </form>
      {result && (
        <section className={`result ${result.isAvailable ? 'available' : 'unavailable'}`} aria-live="polite">
          <strong>{result.isAvailable ? 'Available' : 'Unavailable'}</strong>
          <code>{result.reasonCode}</code>
          <p>{result.message}</p>
        </section>
      )}
      <h2>Existing bookings</h2>
      <ul>{BOOKINGS.map(booking => <li key={booking.id}>{booking.id}: {formatTime(booking.start)}–{formatTime(booking.end)}</li>)}</ul>
    </main>
  );
}
