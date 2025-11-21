"use client";

import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';

export type CartItem = {
  uid: string;
  placeId: string;
  placeName: string;
  time?: string;
  notes?: string;
};

type CartContextType = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'uid'>) => void;
  removeItem: (uid: string) => void;
  clear: () => void;
  count: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = typeof window !== 'undefined' ? localStorage.getItem('hx_cart') : null;
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('hx_cart', JSON.stringify(items));
    } catch (e) {}
  }, [items]);

  const addItem = (item: Omit<CartItem, 'uid'>) => {
    const uid = `${item.placeId}_${Date.now()}`;
    setItems((s) => [...s, { ...item, uid }]);
  };

  const removeItem = (uid: string) => setItems((s) => s.filter((i) => i.uid !== uid));
  const clear = () => setItems([]);

  const value = useMemo(
    () => ({ items, addItem, removeItem, clear, count: items.length }),
    [items]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
