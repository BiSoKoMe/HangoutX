'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Place } from '@/types';
import { RatingPill } from '../ratings/RatingPill';

interface Props {
  place: Place;
}

export const PlaceCard = ({ place }: Props) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = cardRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={`group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } hover:shadow-xl hover:scale-[1.02]`}
    >
      <div
        className="h-64 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url(${place.media[0] ?? '/images/placeholder.jpg'})` }}
      />
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-light uppercase tracking-[0.2em] text-muted">
            {place.category || place.type}
          </span>
          {place.vipAvailable && (
            <span className="rounded-full bg-black/5 px-3 py-1 text-xs font-light text-black">
              VIP
            </span>
          )}
        </div>
        <h3 className="text-2xl font-light text-black transition-opacity group-hover:opacity-70">
          {place.name}
        </h3>
        <p className="line-clamp-2 text-sm font-light leading-relaxed text-muted">
          {place.description}
        </p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs font-light text-muted">{place.address}</span>
          <RatingPill rating={place.averageRating} />
        </div>
        <Link
          href={`/places/${place._id}`}
          className="mt-4 flex w-full items-center justify-center rounded-apple border border-black/10 bg-white px-6 py-3 text-sm font-light text-black transition-all hover:border-black/20 hover:bg-black/5"
        >
          View Details
          <svg
            className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
};
