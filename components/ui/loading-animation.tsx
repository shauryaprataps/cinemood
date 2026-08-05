"use client";

import { motion } from "framer-motion";

const steps = [
  "Understanding your mood...",
  "Matching context...",
  "Finding perfect recommendations...",
];

export function LoadingAnimation() {
  return (
    <div className="rounded-brand border border-border bg-card p-5">
      <div className="flex items-center gap-3">
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
        </span>
        <p className="font-semibold text-white">CineMood AI is thinking</p>
      </div>
      <div className="mt-4 space-y-2">
        {steps.map((step, index) => (
          <motion.p
            key={step}
            className="text-sm text-secondary"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.35, repeat: Infinity, repeatDelay: 1.8 }}
          >
            {step}
          </motion.p>
        ))}
      </div>
    </div>
  );
}
