"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { Place as PlaceType } from '@/types';

export function CheckoutMenu({ place }: { place: PlaceType }) {
  const router = useRouter();
  const { addItem } = useCart();
  const [time, setTime] = useState<string>(() => {
    const now = new Date();
    const iso = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString();
    return iso.slice(0, 16);
  });
  const [notes, setNotes] = useState('');

  const handleAdd = () => {
    addItem({ placeId: place._id, placeName: place.name, time, notes });
    router.push('/cart');
  };

  return (
    <>
      {/* Desktop / larger screens: inline card */}
      <motion.div
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="hidden md:block rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
      >
        <h3 className="mb-4 text-lg font-medium text-black">Checkout</h3>

        <label className="mb-2 block text-sm font-light text-muted">Order time</label>
        <input
          type="datetime-local"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="mb-4 w-full rounded-apple border border-black/10 px-3 py-2 text-sm"
        />

        <label className="mb-2 block text-sm font-light text-muted">Notes</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add a note for your visit (optional)"
          className="mb-4 h-24 w-full rounded-apple border border-black/10 px-3 py-2 text-sm"
        />

        <button
          onClick={handleAdd}
          className="w-full rounded-apple bg-black px-4 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
        >
          Add to Cart
        </button>
      </motion.div>

      {/* Mobile: slide-up fixed panel */}
      <motion.div
        initial={{ y: 120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="md:hidden fixed left-4 right-4 bottom-4 z-50 rounded-2xl bg-white p-4 shadow-xl border border-black/5"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium">Checkout</h3>
          <span className="text-xs text-muted">{place.name}</span>
        </div>

        <label className="mt-3 mb-2 block text-sm font-light text-muted">Order time</label>
        <input
          type="datetime-local"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="mb-2 w-full rounded-apple border border-black/10 px-3 py-2 text-sm"
        />

        <label className="mb-2 block text-sm font-light text-muted">Notes</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Notes (optional)"
          className="mb-3 h-20 w-full rounded-apple border border-black/10 px-3 py-2 text-sm"
        />

        <button
          onClick={handleAdd}
          className="w-full rounded-apple bg-black px-4 py-3 text-sm font-medium text-white"
        >
          Add to Cart
        </button>
      </motion.div>
    </>
  );
}

export default CheckoutMenu;
