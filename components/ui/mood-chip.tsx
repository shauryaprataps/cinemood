"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MoodChipProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export function MoodChip({ label, active, onClick }: MoodChipProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border border-border bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white/76 transition-colors hover:border-primary/35 hover:bg-primary/10 hover:text-white",
        active && "border-primary/40 bg-primary/15 text-primary",
      )}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {label}
    </motion.button>
  );
}
