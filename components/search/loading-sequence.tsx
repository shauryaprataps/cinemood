"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  "Understanding your mood...",
  "Extracting emotional intent...",
  "Searching thousands of movies...",
  "Ranking recommendations...",
  "Found 24 perfect matches.",
];

export function LoadingSequence() {
  return (
    <div className="mx-auto w-full max-w-xl rounded-[28px] border border-border bg-card/80 p-6 shadow-card backdrop-blur">
      <div className="space-y-4">
        {steps.map((step, index) => (
          <motion.div
            key={step}
            className="flex items-center gap-3 text-left"
            initial={{ opacity: 0.2, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.38, duration: 0.34, ease: "easeOut" }}
          >
            <motion.span
              className="grid h-7 w-7 place-items-center rounded-full bg-primary/12 text-primary"
              initial={{ scale: 0.82 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.38, duration: 0.28 }}
            >
              <Check className="h-4 w-4" />
            </motion.span>
            <span className="font-medium text-white/84">{step}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
