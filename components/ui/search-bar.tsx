"use client";

import { ArrowRight, Search } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  value?: string;
  placeholder: string;
  onChange?: (value: string) => void;
  onSubmit?: () => void;
  large?: boolean;
}

export function SearchBar({ value, placeholder, onChange, onSubmit, large }: SearchBarProps) {
  return (
    <motion.form
      className="glass-panel flex w-full items-center gap-3 rounded-[28px] p-3 shadow-card focus-within:border-primary/45"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit?.();
      }}
      whileFocus={{ scale: 1.01 }}
    >
      <Search className="ml-3 hidden h-5 w-5 shrink-0 text-primary sm:block" />
      <input
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        className="min-w-0 flex-1 bg-transparent px-2 py-3 text-base text-white outline-none placeholder:text-secondary"
        placeholder={placeholder}
        aria-label="Describe your mood"
      />
      <Button type="submit" size={large ? "lg" : "default"} className="shrink-0">
        <span className="hidden sm:inline">Search</span>
        <ArrowRight className="h-5 w-5" aria-hidden="true" />
      </Button>
    </motion.form>
  );
}
