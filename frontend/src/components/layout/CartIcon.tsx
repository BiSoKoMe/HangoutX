"use client";

import { useCart } from '@/context/CartContext';

export const CartIcon = () => {
  const { count } = useCart();

  return (
    <span className="relative inline-flex items-center">
      <svg className="h-5 w-5 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4" />
        <circle cx="10" cy="20" r="1" />
        <circle cx="18" cy="20" r="1" />
      </svg>
      {count > 0 && (
        <span className="absolute -right-2 -top-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
          {count}
        </span>
      )}
    </span>
  );
};

export default CartIcon;
