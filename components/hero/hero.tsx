"use client";

import { motion } from "framer-motion";
import { moodChips } from "@/lib/content";
import { HeroSearch } from "@/components/hero/hero-search";
import { HeroVisual } from "@/components/hero/hero-visual";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-28 md:pt-32">
      <div className="container grid min-h-[calc(100vh-7rem)] items-center gap-14 pb-20 lg:grid-cols-[1fr_0.92fr]">
        <div className="relative z-10">
          <motion.p
            className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-primary"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            AI-powered movie discovery
          </motion.p>
          <motion.h1
            className="text-balance max-w-4xl text-6xl font-semibold leading-[0.95] text-white md:text-7xl xl:text-8xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            Find a movie for{" "}
            <span className="font-playfair italic text-primary">your moment.</span>
          </motion.h1>
          <motion.p
            className="mt-7 max-w-xl text-xl leading-8 text-secondary"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
          >
            Describe your mood, not the movie.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
          >
            <HeroSearch />
            <div className="mt-7 flex max-w-2xl flex-wrap gap-3">
              {moodChips.map((chip) => (
                <button
                  key={chip}
                  className="rounded-full border border-border bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white/78 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-primary/10 hover:text-white"
                  type="button"
                >
                  {chip}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
