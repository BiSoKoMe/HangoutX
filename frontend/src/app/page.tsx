'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import HowHangoutWorks from '@/components/home/HowHangoutWorks';

export default function Home() {
  const [heroVisible, setHeroVisible] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Hero fade-in
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative flex min-h-[85vh] items-center justify-center overflow-hidden"
      >
        <div className="ambient-glow absolute inset-0" />
        <div
          className={`relative z-10 mx-auto max-w-4xl px-6 text-center transition-all duration-1000 ${
            heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="mb-6 text-sm font-light uppercase tracking-[0.4em] text-muted">
            HangoutX
          </p>
          <h1 className="text-hero mb-12 font-light text-black">
            Find your perfect hangout spot
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-20">
            <Link href="/explore" className="btn-primary">
              Start Exploring
            </Link>
            <Link href="/admin" className="btn-secondary">
              Add Your Venue
            </Link>
          </div>
          <div className="mt-20 grid gap-8 text-center md:grid-cols-3">
            <div className="reveal-on-scroll">
              <p className="text-4xl font-light text-black">+250</p>
              <p className="mt-2 text-sm font-light text-muted">Hangout spots onboarded</p>
            </div>
            <div className="reveal-on-scroll">
              <p className="text-4xl font-light text-black">45k</p>
              <p className="mt-2 text-sm font-light text-muted">Monthly explorers</p>
            </div>
            <div className="reveal-on-scroll">
              <p className="text-4xl font-light text-black">12</p>
              <p className="mt-2 text-sm font-light text-muted">City partners & tourism boards</p>
            </div>
          </div>
        </div>
      </section>

      {/* Spotlight venues removed as requested */}

      {/* How HangoutX Works (replaces VIP Deals) */}
      <HowHangoutWorks />
      </div>
  );
}
