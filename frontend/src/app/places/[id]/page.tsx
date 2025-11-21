'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { BookingForm } from '@/components/booking/BookingForm';
import CheckoutMenu from '@/components/checkout/CheckoutMenu';
import { MapPreview } from '@/components/map/MapPreview';
import { ReviewFeed } from '@/components/reviews/ReviewFeed';
import { getPlace } from '@/lib/api';
import { Place as PlaceType, Review } from '@/types';

export default function PlaceDetail({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [place, setPlace] = useState<PlaceType | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const data = await getPlace(params.id);
      setPlace(data.place);
      setReviews(data.reviews);
      setLoading(false);
    };
    loadData();
  }, [params.id]);

  if (loading || !place) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center text-muted">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Large Image Banner */}
      <div className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
        <div
          className="h-full w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${place.media[0] ?? '/images/placeholder.jpg'})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        {/* Back Button */}
        <div className="absolute left-6 top-6 z-10">
          <Link
            href="/explore"
            className="group flex items-center gap-2 rounded-apple border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-light text-white transition-all hover:bg-white/20"
          >
            <svg
              className="h-4 w-4 transition-transform group-hover:-translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Explore
          </Link>
        </div>
      </div>

      {/* Content Section */}
      <div className="mx-auto max-w-7xl space-y-16 px-6 py-16">
        {/* Header Section */}
        <section className="reveal-on-scroll">
          <div className="mb-4">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-muted">
              {place.category || place.type}
            </span>
          </div>
          <h1 className="mb-6 text-5xl font-light text-black md:text-6xl">{place.name}</h1>
          <p className="mb-8 text-xl font-light leading-relaxed text-muted">
            {place.description}
          </p>

          {/* Google Maps Link */}
          {place.maps && (
            <a
              href={place.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-apple border border-black/10 bg-white px-6 py-3 text-sm font-light text-black transition-all hover:border-black/20 hover:bg-black/5"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              Open in Google Maps
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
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
            </a>
          )}
        </section>

        {/* Main Content Grid */}
        <section className="reveal-on-scroll grid gap-12 md:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            {/* Tags */}
            {place.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {place.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-apple border border-black/10 bg-white px-4 py-2 text-sm font-light text-black"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Amenities */}
            {place.amenities.length > 0 && (
              <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
                <p className="mb-4 text-lg font-light text-black">Amenities</p>
                <div className="flex flex-wrap gap-3">
                  {place.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="rounded-apple bg-black/5 px-4 py-2 text-sm font-light text-black"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Location Details */}
            <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-xl font-light text-black">Location</h3>
              <p className="mb-2 text-sm font-light text-muted">{place.address}</p>
              <p className="text-sm font-light text-muted">{place.city}</p>
            </div>
          </div>

          {/* Booking Form + Checkout */}
          <div className="reveal-on-scroll space-y-6">
            <BookingForm placeId={place._id} />
            <CheckoutMenu place={place} />
          </div>
        </section>

        {/* Map Section */}
        <section className="reveal-on-scroll">
          <MapPreview latitude={place.latitude} longitude={place.longitude} height={400} />
        </section>

        {/* Reviews Section */}
        {reviews.length > 0 && (
          <section className="reveal-on-scroll">
            <ReviewFeed reviews={reviews} />
          </section>
        )}
      </div>
    </div>
  );
}
