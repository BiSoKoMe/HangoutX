'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

interface MegaMenuItem {
  name: string;
  href: string;
}

interface MegaMenuProps {
  items: MegaMenuItem[];
  isOpen: boolean;
  onClose: () => void;
}

export const MegaMenu = ({ items, isOpen, onClose }: MegaMenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/5 backdrop-blur-sm"
            onClick={onClose}
          />
          {/* Menu Panel */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-full z-50 mt-2 w-[600px] -translate-x-1/2"
            onMouseLeave={onClose}
          >
            <div className="glass rounded-2xl border border-black/5 p-8 shadow-apple-lg">
              <div className="grid grid-cols-2 gap-6">
                {items.map((item) => (
                  <Link
                    key={item.href}
                    href={`/explore?q=${encodeURIComponent(item.name)}`}
                    onClick={onClose}
                    className="group flex items-center gap-3 rounded-apple px-4 py-3 transition-all duration-200 hover:bg-black/5 hover:scale-[1.02]"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-light text-black transition-opacity group-hover:opacity-70">
                        {item.name}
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
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

