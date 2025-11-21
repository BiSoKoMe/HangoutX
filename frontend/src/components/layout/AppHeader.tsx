'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MegaMenuNav } from '../navigation/MegaMenuNav';
import { MobileNav } from '../navigation/MobileNav';
import CartIcon from './CartIcon';

export const AppHeader = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-[100] bg-white backdrop-blur-md border-b border-black/10 transition-all duration-300"
      style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)' }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 md:px-8 min-h-[64px]">
        <Link
          href="/"
          className="text-xl font-light tracking-tight transition-opacity duration-300 hover:opacity-70 flex-shrink-0"
        >
          Hangout<span className="font-extralight">X</span>
        </Link>
        
        {/* Desktop Mega Menu Navigation */}
        <div className="flex-1 flex justify-center min-w-0">
          <MegaMenuNav />
        </div>
        
        {/* Mobile Navigation */}
        <div className="flex-shrink-0 md:hidden">
          <MobileNav />
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <nav className="hidden md:flex items-center gap-4">
            <Link href="/profile" aria-label="Favorites" className="text-muted p-2 rounded hover:bg-black/5">
              <svg className="h-5 w-5 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>

            <Link href="/cart" aria-label="Cart" className="text-muted p-2 rounded hover:bg-black/5">
              <CartIcon />
            </Link>
          </nav>

          <div className="block md:hidden">
            <Link href="/cart">
              <CartIcon />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
