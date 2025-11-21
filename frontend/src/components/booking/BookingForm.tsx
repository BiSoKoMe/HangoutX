'use client';

import { useState } from 'react';

interface Props {
  placeId: string;
}

export const BookingForm = ({ placeId }: Props) => {
  const [partySize, setPartySize] = useState(2);
  const [schedule, setSchedule] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ placeId, partySize, schedule, notes }),
      });
      setStatus('success');
    } catch (error) {
      console.error(error);
      setStatus('idle');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card-premium space-y-6 p-8"
    >
      <div>
        <h3 className="text-2xl font-light text-black">Book a visit</h3>
        <p className="mt-2 text-sm font-light text-muted">Connects to QPay via backend API.</p>
      </div>

      <label className="block">
        <span className="mb-2 block text-sm font-light text-black">Party size</span>
        <input
          type="number"
          min={1}
          value={partySize}
          onChange={(e) => setPartySize(Number(e.target.value))}
          className="w-full rounded-apple border border-black/10 bg-white px-4 py-3 text-sm font-light text-black transition-all focus:border-black/20 focus:outline-none"
          required
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-light text-black">Schedule</span>
        <input
          type="datetime-local"
          value={schedule}
          onChange={(e) => setSchedule(e.target.value)}
          className="w-full rounded-apple border border-black/10 bg-white px-4 py-3 text-sm font-light text-black transition-all focus:border-black/20 focus:outline-none"
          required
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-light text-black">Notes</span>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full rounded-apple border border-black/10 bg-white px-4 py-3 text-sm font-light text-black transition-all focus:border-black/20 focus:outline-none"
          rows={3}
          placeholder="Include preferences or VIP code"
        />
      </label>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary w-full disabled:opacity-50"
      >
        {status === 'loading' ? 'Creating booking...' : 'Book with QPay'}
      </button>

      {status === 'success' && (
        <p className="text-center text-sm font-light text-muted">Booking request sent!</p>
      )}
    </form>
  );
};
