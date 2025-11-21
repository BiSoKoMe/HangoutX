'use client';

import { Deal } from '@/types';

interface Props {
  deal: Deal;
}

export const DealCard = ({ deal }: Props) => (
  <div className="card-premium min-w-[280px] p-6 transition-all duration-500 hover:scale-[1.02]">
    <p className="text-xs font-light uppercase tracking-[0.2em] text-muted">VIP Deal</p>
    <h3 className="mt-3 text-lg font-light text-black">{deal.title}</h3>
    <p className="mt-2 text-sm font-light leading-relaxed text-muted">{deal.description}</p>
    <div className="mt-4 flex items-center justify-between border-t border-black/5 pt-4">
      <span className="text-sm font-light text-black">{deal.placeName}</span>
      <span className="text-lg font-light text-black">-{deal.discount}%</span>
    </div>
    <p className="mt-3 text-xs font-light text-muted">Valid until {deal.validUntil}</p>
  </div>
);
