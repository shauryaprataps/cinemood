"use client";

import { motion } from "framer-motion";
import { Film, Sparkles, Star } from "lucide-react";

const cards = [
  { title: "Cozy dinner watch", meta: "Warm pacing · 92 min", score: "96%" },
  { title: "Rainy night mystery", meta: "Moody · clever · calm", score: "91%" },
  { title: "Soft sci-fi escape", meta: "Beautiful · low stress", score: "94%" },
];

export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[560px] lg:max-w-none">
      <div className="absolute inset-0 rounded-[40px] bg-radial-gold blur-2xl" />
      <div className="absolute inset-x-8 top-10 h-72 rounded-full bg-primary/20 blur-[90px]" />
      <motion.div
        className="glass-panel absolute inset-4 overflow-hidden rounded-[36px] shadow-card"
        initial={{ opacity: 0, scale: 0.94, y: 28 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(245,199,107,0.18),transparent_38%,rgba(255,255,255,0.07)_70%,transparent)]" />
        <div className="absolute -right-20 top-8 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -right-6 top-24 h-40 w-40 rounded-full border border-primary/25" />
        <div className="absolute left-8 top-8 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-black">
            <Film className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Tonight&apos;s Signal</p>
            <p className="text-xs text-secondary">Mood mapped in real time</p>
          </div>
        </div>

        <div className="absolute left-8 right-8 top-28 h-48 overflow-hidden rounded-[28px] border border-white/10 bg-black/30">
          <div className="grid h-full grid-cols-5 gap-2 p-3 opacity-80">
            {Array.from({ length: 15 }).map((_, index) => (
              <div
                key={index}
                className="rounded-xl bg-gradient-to-b from-white/18 to-white/[0.03]"
              />
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent" />
        </div>

        <div className="absolute bottom-8 left-8 right-8 space-y-3">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              className="flex items-center justify-between rounded-[22px] border border-white/10 bg-white/[0.07] p-4 backdrop-blur-xl"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.45 + index * 0.12 }}
            >
              <div>
                <p className="font-semibold text-white">{card.title}</p>
                <p className="mt-1 text-sm text-secondary">{card.meta}</p>
              </div>
              <span className="rounded-full bg-primary/15 px-3 py-1 text-sm font-bold text-primary">
                {card.score}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="glass-panel absolute -left-2 top-28 hidden rounded-[24px] p-4 shadow-card sm:block"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex items-center gap-3">
          <Sparkles className="h-5 w-5 text-primary" />
          <span className="text-sm font-semibold">Not a genre. A feeling.</span>
        </div>
      </motion.div>

      <motion.div
        className="glass-panel absolute -right-2 bottom-32 hidden rounded-[24px] p-4 shadow-card md:block"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex items-center gap-2 text-primary">
          <Star className="h-4 w-4 fill-current" />
          <Star className="h-4 w-4 fill-current" />
          <Star className="h-4 w-4 fill-current" />
          <Star className="h-4 w-4 fill-current" />
          <Star className="h-4 w-4" />
        </div>
        <p className="mt-2 text-sm text-white/80">Mood fit: cinematic</p>
      </motion.div>
    </div>
  );
}
