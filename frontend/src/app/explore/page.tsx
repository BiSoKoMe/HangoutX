'use client';

import { Suspense, useEffect, useState, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { getPlaces } from '@/lib/api';
import { Place } from '@/types';

const CATEGORIES = ['Activity', 'Education', 'Hangout', 'Movie', 'Pubs', 'Restaurant'] as const;
type Category = typeof CATEGORIES[number];

const categoryLabels: Record<Category, string> = {
  Activity: 'Activity Centers',
  Education: 'Education Centers',
  Hangout: 'Hangout Spots',
  Movie: 'Movie Theaters',
  Pubs: 'Pubs & Bars',
  Restaurant: 'Restaurants',
};

// Map frontend categories to database categories
const categoryMapping: Record<Category, string[]> = {
  Activity: ['Activities'],
  Education: ['Education'],
  Hangout: ['Hangout'],
  Movie: ['Movies'],
  Pubs: ['Pubs'],
  Restaurant: ['Restaurants'],
};

// Map URL category parameter to frontend category
const urlCategoryToCategory = (urlCategory: string | null): Category | null => {
  if (!urlCategory) return null;
  const normalized = urlCategory.toLowerCase();
  const mapping: Record<string, Category> = {
    activity: 'Activity',
    activities: 'Activity',
    education: 'Education',
    hangout: 'Hangout',
    movie: 'Movie',
    movies: 'Movie',
    pub: 'Pubs',
    pubs: 'Pubs',
    restaurant: 'Restaurant',
    restaurants: 'Restaurant',
  };
  return mapping[normalized] || null;
};

function ExploreContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<Category>('Activity');
  const [places, setPlaces] = useState<Place[]>([]);
  const [filteredPlaces, setFilteredPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hasScrolledFromUrl, setHasScrolledFromUrl] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const cardsSectionRef = useRef<HTMLDivElement>(null);

  // Read URL parameter and set initial category
  useEffect(() => {
    const urlCategory = searchParams.get('category');
    const categoryFromUrl = urlCategoryToCategory(urlCategory);
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl);
      setHasScrolledFromUrl(false); // Reset scroll flag when URL changes
    }
  }, [searchParams]);

  useEffect(() => {
    const loadPlaces = async () => {
      try {
        setLoading(true);
        const data = await getPlaces('');
        console.log('Loaded places:', data.length);
        setPlaces(data);
      } catch (error) {
        console.error('Error loading places:', error);
      } finally {
        setLoading(false);
      }
    };
    loadPlaces();
  }, []);

  useEffect(() => {
    if (places.length === 0) return;
    
    // Smooth transition when category changes
    setIsTransitioning(true);
    
    const timer = setTimeout(() => {
      // Filter places by selected category
      const mappedCategories = categoryMapping[selectedCategory];
      const filtered = places.filter((place) => {
        const placeCategory = place.category || place.type;
        return mappedCategories.includes(placeCategory);
      });
      
      setFilteredPlaces(filtered);
      
      // Reset scroll position
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      }
      
      setTimeout(() => setIsTransitioning(false), 50);
    }, 150);
    
    return () => clearTimeout(timer);
  }, [selectedCategory, places]);

  // Auto-scroll to cards section when coming from URL parameter (only once)
  useEffect(() => {
    if (!loading && filteredPlaces.length > 0 && searchParams.get('category') && !hasScrolledFromUrl) {
      const timer = setTimeout(() => {
        if (cardsSectionRef.current) {
          cardsSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setHasScrolledFromUrl(true);
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [loading, filteredPlaces.length, searchParams, hasScrolledFromUrl]);

  const handleCategoryClick = (category: Category) => {
    if (category !== selectedCategory) {
      // Update URL without page reload
      const urlCategory = category.toLowerCase();
      router.push(`/explore?category=${urlCategory}`, { scroll: false });
      setSelectedCategory(category);
      setHasScrolledFromUrl(false); // Don't auto-scroll on manual category change
    }
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Category Selector Bar */}
      <div className="mb-8">
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-3 pb-2" style={{ scrollSnapType: 'x mandatory' } as React.CSSProperties}>
            {CATEGORIES.map((category) => (
              <motion.button
                key={category}
                onClick={() => handleCategoryClick(category)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                animate={{
                  scale: selectedCategory === category ? 1.05 : 1,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 400,
                  damping: 25,
                  duration: 0.3,
                }}
                className={`
                  flex-shrink-0 rounded-full px-6 py-2.5 text-sm font-light
                  scroll-snap-align-start
                  ${
                    selectedCategory === category
                      ? 'bg-black text-white font-medium shadow-lg'
                      : 'bg-white text-black border border-black/10 hover:border-black/20 hover:bg-black/5'
                  }
                `}
                style={{ scrollSnapAlign: 'start' }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Section Title */}
      <motion.div
        key={selectedCategory}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="mb-6"
      >
        <h1 className="text-4xl font-semibold text-black md:text-5xl">
          {categoryLabels[selectedCategory]}
        </h1>
      </motion.div>

      {/* Horizontal Scrolling Places Row */}
      {loading ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-muted py-12"
        >
          Loading...
        </motion.div>
      ) : (
        <div ref={cardsSectionRef} className="relative">
          {/* Scroll Buttons - Only show on desktop when there are places */}
          {filteredPlaces.length > 0 && (
            <>
              <button
                onClick={scrollLeft}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-lg border border-black/10 hover:bg-white hover:scale-110 transition-all duration-300"
                aria-label="Scroll left"
              >
                <svg
                  className="w-5 h-5 text-black"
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
              </button>
              <button
                onClick={scrollRight}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-lg border border-black/10 hover:bg-white hover:scale-110 transition-all duration-300"
                aria-label="Scroll right"
              >
                <svg
                  className="w-5 h-5 text-black"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </>
          )}

          {/* Edge Shadows */}
          <div className="absolute left-0 top-0 bottom-4 w-20 bg-gradient-to-r from-white to-transparent pointer-events-none z-10 hidden md:block" />
          <div className="absolute right-0 top-0 bottom-4 w-20 bg-gradient-to-l from-white to-transparent pointer-events-none z-10 hidden md:block" />

          <AnimatePresence mode="wait">
            {filteredPlaces.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="text-center text-muted py-12"
              >
                <p className="text-lg">No places found in this category</p>
                <p className="mt-2 text-sm">Try selecting a different category</p>
              </motion.div>
            ) : (
              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{
                  duration: 0.3,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                <div
                  ref={scrollContainerRef}
                  className="overflow-x-auto scrollbar-hide smooth-scroll pb-4"
                  style={{
                    scrollSnapType: 'x mandatory',
                    WebkitOverflowScrolling: 'touch',
                    scrollBehavior: 'smooth',
                  } as React.CSSProperties}
                >
                  <motion.div
                    className="flex gap-6"
                    style={{ width: 'max-content' }}
                    initial="hidden"
                    animate={isTransitioning ? 'hidden' : 'visible'}
                    variants={{
                      hidden: { opacity: 0 },
                      visible: {
                        opacity: 1,
                        transition: {
                          staggerChildren: 0.05,
                          delayChildren: 0.1,
                        },
                      },
                    }}
                  >
                    {filteredPlaces.map((place) => (
                      <motion.div
                        key={place._id}
                        variants={{
                          hidden: { opacity: 0, y: 30, scale: 0.9 },
                          visible: {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            transition: {
                              type: 'spring',
                              stiffness: 300,
                              damping: 25,
                              duration: 0.4,
                            },
                          },
                        }}
                        style={{ scrollSnapAlign: 'start' }}
                        whileHover={{
                          scale: 1.03,
                          rotateZ: 2,
                          transition: {
                            type: 'spring',
                            stiffness: 400,
                            damping: 25,
                            duration: 0.3,
                          },
                        }}
                        className="rounded-2xl"
                      >
                        <Link
                          href={`/places/${place._id}`}
                          className="group block flex-shrink-0 w-[280px] rounded-2xl bg-white shadow-lg overflow-hidden transition-shadow duration-300 hover:shadow-2xl"
                        >
                          {/* Image */}
                          <motion.div
                            className="h-48 w-full bg-cover bg-center relative overflow-hidden"
                            style={{
                              backgroundImage: `url(${place.media[0] ?? '/images/placeholder.jpg'})`,
                            }}
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                          />
                          
                          {/* Content */}
                          <motion.div
                            className="p-5 space-y-3"
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          >
                            <div>
                              <p className="text-xs font-light uppercase tracking-[0.1em] text-muted mb-1">
                                {place.category || place.type}
                              </p>
                              <h3 className="text-lg font-medium text-black line-clamp-1">
                                {place.name}
                              </h3>
                            </div>
                            
                            <div className="flex items-center gap-2 text-xs font-light text-muted">
                              <svg
                                className="h-4 w-4"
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
                              <span className="line-clamp-1">{place.address}</span>
                            </div>
                          </motion.div>
                        </Link>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="text-center text-muted py-12">Loading...</div>}>
      <ExploreContent />
    </Suspense>
  );
}
