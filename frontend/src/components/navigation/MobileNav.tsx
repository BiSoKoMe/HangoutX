'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { getPlaces } from '@/lib/api';
import { Place } from '@/types';

interface MegaMenuItem {
  name: string;
  href: string;
}

interface NavItem {
  label: string;
  items: MegaMenuItem[];
}

// localStorage utilities
const getFavorites = (): string[] => {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem('favorites') || '[]');
  } catch {
    return [];
  }
};

const getCart = (): string[] => {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem('cart') || '[]');
  } catch {
    return [];
  }
};

export const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [navItems, setNavItems] = useState<NavItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [places, setPlaces] = useState<Place[]>([]);
  const menuRef = useRef<HTMLDivElement>(null);

  // Load places
  useEffect(() => {
    const loadPlaces = async () => {
      try {
        const data = await getPlaces('');
        setPlaces(data);
      } catch (error) {
        console.error('Failed to load places:', error);
        setPlaces([]);
      }
    };
    loadPlaces();
  }, []);

  // Update nav items when places or localStorage changes
  useEffect(() => {
    if (places.length === 0) {
      setNavItems([]);
      setLoading(false);
      return;
    }

    const favorites = getFavorites();
    const cart = getCart();

    const favoritePlaces = places.filter((place) => favorites.includes(place._id));
    const orderablePlaces = places.filter((place) => place.orderable === true);
    const cartPlaces = places.filter((place) => cart.includes(place._id));

    const items: NavItem[] = [
      {
        label: 'Favorite',
        items: favoritePlaces.map((place) => ({
          name: place.name,
          href: `/places/${place._id}`,
        })),
      },
      {
        label: 'Order',
        items: orderablePlaces.map((place) => ({
          name: place.name,
          href: `/places/${place._id}`,
        })),
      },
    ];

    setNavItems(items);
    setLoading(false);
  }, [places]);

  // Listen for storage changes
  useEffect(() => {
    const handleStorageChange = () => {
      const favorites = getFavorites();
      const cart = getCart();

      const favoritePlaces = places.filter((place) => favorites.includes(place._id));
      const orderablePlaces = places.filter((place) => place.orderable === true);
      const cartPlaces = places.filter((place) => cart.includes(place._id));

      const items: NavItem[] = [
        {
          label: 'Favorite',
          items: favoritePlaces.map((place) => ({
            name: place.name,
            href: `/places/${place._id}`,
          })),
        },
        {
          label: 'Order',
          items: orderablePlaces.map((place) => ({
            name: place.name,
            href: `/places/${place._id}`,
          })),
        },
      ];

      setNavItems(items);
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('favoritesUpdated', handleStorageChange);
    window.addEventListener('cartUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('favoritesUpdated', handleStorageChange);
      window.removeEventListener('cartUpdated', handleStorageChange);
    };
  }, [places]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setActiveIndex(null);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div ref={menuRef} className="md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 text-sm font-light text-black"
      >
        <span>Menu</span>
        <motion.svg
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </motion.svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed left-0 right-0 top-[60px] z-50 max-h-[calc(100vh-60px)] overflow-y-auto bg-white shadow-apple-lg"
          >
            <div className="border-t border-black/5 p-4">
              {loading ? (
                <div className="px-4 py-3 text-sm font-light text-muted">Loading...</div>
              ) : navItems.length === 0 ? (
                <div className="px-4 py-3 text-sm font-light text-muted">No items available</div>
              ) : (
                navItems.map((item, index) => (
                  <div key={item.label} className="border-b border-black/5 last:border-b-0">
                    <button
                      onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                      className="flex w-full items-center justify-between px-4 py-3 text-sm font-light text-black"
                    >
                      <span>{item.label}</span>
                      <motion.svg
                        animate={{ rotate: activeIndex === index ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M19 9l-7 7-7-7"
                        />
                      </motion.svg>
                    </button>
                    <AnimatePresence>
                      {activeIndex === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden bg-black/2"
                        >
                          <div className="px-4 py-2">
                            {item.items.length > 0 ? (
                              item.items.map((menuItem) => (
                                <Link
                                  key={menuItem.href}
                                  href={menuItem.href}
                                  onClick={() => {
                                    setIsOpen(false);
                                    setActiveIndex(null);
                                  }}
                                  className="block px-4 py-2 text-sm font-light text-muted transition-opacity hover:opacity-70"
                                >
                                  {menuItem.name}
                                </Link>
                              ))
                            ) : (
                              <div className="px-4 py-2 text-sm font-light text-muted">
                                {item.label === 'Favorite' && 'No favorites yet'}
                                {item.label === 'Order' && 'No orderable places available'}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
