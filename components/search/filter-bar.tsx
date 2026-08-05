"use client";

import { motion } from "framer-motion";
import { filterGroups } from "@/lib/search-mock-data";
import { cn } from "@/lib/utils";

interface FilterBarProps {
  activeFilters: string[];
  onToggle: (filter: string) => void;
}

export function FilterBar({ activeFilters, onToggle }: FilterBarProps) {
  return (
    <div className="space-y-5">
      {filterGroups.map((group) => (
        <div key={group.label}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
            {group.label}
          </p>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {group.options.map((option) => {
              const active = activeFilters.includes(option);

              return (
                <motion.button
                  key={option}
                  type="button"
                  onClick={() => onToggle(option)}
                  className={cn(
                    "shrink-0 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-semibold text-white/72 transition-colors hover:border-primary/35 hover:text-white",
                    active && "border-primary/45 bg-primary/15 text-primary",
                  )}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {option}
                </motion.button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
