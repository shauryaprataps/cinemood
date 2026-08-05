"use client";

import { ArrowRight, Search } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  initialValue?: string;
  compact?: boolean;
  autoFocus?: boolean;
}

export function SearchBar({ initialValue = "", compact, autoFocus }: SearchBarProps) {
  const [value, setValue] = useState(initialValue);
  const router = useRouter();

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  const submitSearch = () => {
    const query = value.trim();
    if (!query) return;
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <motion.form
      layoutId="cinemood-search-bar"
      className="glass-panel flex w-full items-center gap-3 rounded-[28px] p-3 shadow-card focus-within:border-primary/45"
      onSubmit={(event) => {
        event.preventDefault();
        submitSearch();
      }}
      whileFocus={{ scale: 1.01 }}
    >
      <Search className="ml-3 hidden h-5 w-5 shrink-0 text-primary sm:block" />
      <input
        autoFocus={autoFocus}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className="min-w-0 flex-1 bg-transparent px-2 py-3 text-base text-white outline-none placeholder:text-secondary"
        placeholder="I'm eating dinner and want something cozy..."
        aria-label="Describe your mood"
      />
      <Button type="submit" size={compact ? "default" : "lg"} className="shrink-0">
        <span className="hidden sm:inline">Search</span>
        <ArrowRight className="h-5 w-5" aria-hidden="true" />
      </Button>
    </motion.form>
  );
}
