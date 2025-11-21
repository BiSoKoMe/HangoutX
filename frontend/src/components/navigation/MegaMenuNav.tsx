'use client';

import { useState, useRef, useEffect } from 'react';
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

export const MegaMenuNav = () => {
  const [activeMenu, setActiveMenu] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [navItems, setNavItems] = useState<NavItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [places, setPlaces] = useState<Place[]>([]);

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

  // Listen for storage changes to update favorites and cart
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
    // Also listen for custom events for same-tab updates
    window.addEventListener('favoritesUpdated', handleStorageChange);
    window.addEventListener('cartUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('favoritesUpdated', handleStorageChange);
      window.removeEventListener('cartUpdated', handleStorageChange);
    };
  }, [places]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (activeMenu !== null) {
        const target = event.target as HTMLElement;
        if (!target.closest('.mega-menu-container')) {
          setActiveMenu(null);
        }
      }
    };

    if (activeMenu !== null) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [activeMenu]);

  const handleClick = (index: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Toggle menu: if clicking the same menu, close it; otherwise open the clicked one
    setActiveMenu(activeMenu === index ? null : index);
  };

  if (loading) {
    return (
      <nav className="relative hidden items-center gap-1 md:flex">
        <div className="px-4 py-2 text-sm font-light text-muted">Loading...</div>
      </nav>
    );
  }

  if (navItems.length === 0) {
    return null;
  }

  return (
    <nav className="relative hidden items-center gap-1 md:flex">
      {navItems.map((item, index) => (
        <div
          key={item.label}
          className="relative mega-menu-container"
        >
          <button
            type="button"
            onClick={(e) => handleClick(index, e)}
            className={`relative px-4 py-2 text-sm font-light text-black transition-all duration-200 block ${
              activeMenu === index
                ? 'opacity-100'
                : 'opacity-70 hover:opacity-100 hover:scale-[1.02]'
            }`}
          >
            {item.label}
            {activeMenu === index && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute bottom-0 left-0 right-0 h-[1px] bg-black"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </button>

          {/* Mega Menu */}
          <AnimatePresence>
            {activeMenu === index && (
              <>
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 z-40 bg-black/5 backdrop-blur-sm"
                  onClick={() => setActiveMenu(null)}
                />
                {/* Menu Panel */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-1/2 top-full z-50 mt-3 w-[600px] -translate-x-1/2 mega-menu-container"
                >
                  <div className="glass rounded-2xl border border-black/5 p-8 shadow-apple-lg">
                    {item.items.length > 0 ? (
                      <div className="grid grid-cols-2 gap-4">
                        {item.items.map((menuItem) => (
                          <Link
                            key={menuItem.href}
                            href={menuItem.href}
                            onClick={() => setActiveMenu(null)}
                            className="group flex items-center gap-3 rounded-apple px-4 py-3 transition-all duration-200 hover:bg-black/5 hover:scale-[1.02]"
                          >
                            <div className="flex-1">
                              <p className="text-sm font-light text-black transition-opacity group-hover:opacity-70">
                                {menuItem.name}
                              </p>
                            </div>
                            <svg
                              className="h-4 w-4 text-muted opacity-0 transition-opacity group-hover:opacity-100"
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
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <p className="text-sm font-light text-muted">
                          {item.label === 'Favorite' && 'No favorites yet'}
                          {item.label === 'Order' && 'No orderable places available'}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      ))}
    </nav>
  );
};
