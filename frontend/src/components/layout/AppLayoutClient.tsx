'use client';

import { useEffect } from 'react';
import { AppHeader } from './AppHeader';
import { AppFooter } from './AppFooter';
import { initScrollReveal } from '@/lib/scrollReveal';
import { CartProvider } from '@/context/CartContext';

export function AppLayoutClient({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const cleanup = initScrollReveal();
    return cleanup;
  }, []);

  return (
    <>
      <CartProvider>
        <AppHeader />
        <main className="page-transition pt-[64px]">{children}</main>
        <AppFooter />
      </CartProvider>
    </>
  );
}

