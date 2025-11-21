"use client";

import { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";

const cards = [
  {
    title: "Discover Places Instantly",
    body:
      "Find the best restaurants, cafés, pubs, hangouts, movie theaters, libraries, and activity centers in Ulaanbaatar. All in one clean and easy interface.",
  },
  {
    title: "Explore With Real Photos",
    body:
      "Every venue shows real gallery images, live Google Maps locations, ratings, detailed descriptions, and VIP tags. No fakes — everything is verified.",
  },
  {
    title: "Save & Manage Your Favorites",
    body:
      "Add places to your Favorites or Cart to keep track of where you want to go next. Perfect for planning dates, hangouts, study sessions, or nights out.",
  },
  {
    title: "Smart Recommendations",
    body:
      "HangoutX learns your style and shows personalized suggestions — cafés for studying, fun activities, cinemas, rooftop lounges, and more.",
  },
];

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function HowHangoutWorks() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      setOffset(y * 0.06);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      className="mx-auto max-w-7xl px-6"
      style={{ transform: `translateY(${offset}px)` }}
      aria-label="How HangoutX Works"
    >
      <div className="mb-8">
        <p className="mb-2 text-xs font-light uppercase tracking-[0.4em] text-muted">How it works</p>
        <h2 className="text-4xl font-light text-black">How HangoutX Works</h2>
        <p className="mt-3 text-lg font-light text-muted">A simple, modern way to find and plan the best hangouts.</p>
      </div>

      <div className="rounded-3xl bg-gradient-to-br from-white via-gray-50 to-gray-100 p-6 shadow-sm">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {cards.map((c) => (
            <motion.article
              key={c.title}
              variants={item}
              whileHover={{ scale: 1.03 }}
              className="rounded-2xl bg-white p-6 shadow-[0_6px_18px_rgba(12,15,20,0.06)] transition-transform will-change-transform"
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                minHeight: 160,
              }}
            >
              <h3 className="text-xl font-medium text-black mb-2">{c.title}</h3>
              <p className="text-sm font-light text-muted">{c.body}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
