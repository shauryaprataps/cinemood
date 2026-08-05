"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { movies } from "@/lib/mock-data";
import { MoodChip } from "@/components/ui/mood-chip";
import { SearchBar } from "@/components/ui/search-bar";
import { LoadingAnimation } from "@/components/ui/loading-animation";
import { SkeletonLoader } from "@/components/ui/skeleton-loader";
import { RecommendationCard } from "@/components/cards/recommendation-card";
import { useAppStore } from "@/store/use-app-store";

const suggestions = ["Late night", "Rainy day", "Heartbreak", "Family movie", "Quick watch", "Mind bending"];

export function SearchExperience() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const setActivePrompt = useAppStore((state) => state.setActivePrompt);

  const results = useMemo(() => {
    const seed = query.length || 7;
    return movies.slice(seed % 12, (seed % 12) + 12);
  }, [query]);

  const runSearch = () => {
    setActivePrompt(query || "I'm eating dinner and want something calm.");
    setHasSearched(true);
    setIsLoading(true);
    window.setTimeout(() => setIsLoading(false), 1400);
  };

  return (
    <div className="space-y-8">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">AI Search</p>
        <h1 className="mt-5 text-balance text-5xl font-semibold leading-tight md:text-7xl">
          Tell CineMood what the night feels like.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-secondary">
          Search with mood, situation, attention span, weather, company, or anything else that matters.
        </p>
      </div>
      <SearchBar
        value={query}
        onChange={setQuery}
        onSubmit={runSearch}
        placeholder="I'm eating dinner and want something calm."
        large
      />
      <div className="flex flex-wrap justify-center gap-3">
        {suggestions.map((suggestion) => (
          <MoodChip key={suggestion} label={suggestion} onClick={() => setQuery(suggestion)} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
            <LoadingAnimation />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <SkeletonLoader key={index} className="h-[520px]" />
              ))}
            </div>
          </motion.div>
        ) : hasSearched ? (
          <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {results.map((movie, index) => (
              <RecommendationCard key={movie.id} movie={movie} index={index} />
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
