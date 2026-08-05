"use client";

import { motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSearch() {
  return (
    <motion.form
      className="glass-panel group mt-10 flex w-full max-w-2xl items-center gap-3 rounded-[28px] p-3 shadow-card transition-all duration-300 focus-within:scale-[1.015] focus-within:border-primary/45"
      onSubmit={(event) => event.preventDefault()}
      aria-label="Describe your movie mood"
    >
      <Search className="ml-3 hidden h-5 w-5 shrink-0 text-primary sm:block" />
      <input
        className="min-w-0 flex-1 bg-transparent px-2 py-3 text-base text-white outline-none placeholder:text-secondary"
        placeholder="I'm eating dinner and want something cozy..."
        aria-label="Movie mood"
      />
      <Button type="submit" size="lg" className="shrink-0 rounded-[22px] px-5 sm:px-7">
        <span className="hidden sm:inline">Search</span>
        <ArrowRight className="h-5 w-5" aria-hidden="true" />
      </Button>
    </motion.form>
  );
}
