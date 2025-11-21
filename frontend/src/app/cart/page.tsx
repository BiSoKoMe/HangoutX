"use client";

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const router = useRouter();
  const { items, removeItem, clear } = useCart();

  const handleConfirm = () => {
    // placeholder confirmation flow
    alert('Order confirmed!');
    clear();
    router.push('/');
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <header className="mb-8 flex items-center justify-between">
        <nav className="flex gap-6">
          <Link href="/cart" className="text-lg font-medium">Order</Link>
          <Link href="/profile" className="text-lg font-light text-muted">Favorites</Link>
          <Link href="/cart" className="text-lg font-light text-muted">Cart</Link>
        </nav>
      </header>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-black/5 bg-white p-12 text-center">
          <p className="mb-4 text-lg font-light text-muted">Your cart is empty.</p>
          <Link href="/explore" className="btn-primary">Explore places</Link>
        </div>
      ) : (
        <div className="space-y-6">
          {items.map((it) => (
            <div key={it.uid} className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-lg font-medium text-black">{it.placeName}</p>
                  <p className="mt-2 text-sm font-light text-muted">Time: {it.time}</p>
                  {it.notes && <p className="mt-1 text-sm font-light text-muted">Notes: {it.notes}</p>}
                </div>
                <div className="flex flex-col items-end gap-2">
                  <button
                    onClick={() => removeItem(it.uid)}
                    className="text-sm font-light text-red-500"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="sticky bottom-6 z-40 mx-auto max-w-3xl">
            <div className="rounded-3xl bg-white p-4 shadow-lg">
              <button
                onClick={handleConfirm}
                className="w-full rounded-apple bg-black px-6 py-3 text-white"
              >
                Confirm Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
