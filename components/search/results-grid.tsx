"use client";

import { useMemo, useState } from "react";
import { searchRecommendations } from "@/lib/search-mock-data";
import { FilterBar } from "@/components/search/filter-bar";
import { MovieCard } from "@/components/search/movie-card";

export function ResultsGrid() {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const filteredResults = useMemo(() => {
    if (!activeFilters.length) return searchRecommendations;

    return searchRecommendations.filter((movie) =>
      activeFilters.every((filter) => {
        if (filter === "<90 min") return parseInt(movie.runtime, 10) < 90;
        if (filter === "90-120 min") {
          const minutes = parseInt(movie.runtime, 10);
          return minutes >= 90 && minutes <= 120;
        }
        if (filter === "120+") return parseInt(movie.runtime, 10) > 120;

        return (
          movie.language === filter ||
          movie.contentType === filter ||
          movie.moods.includes(filter)
        );
      }),
    );
  }, [activeFilters]);

  const toggleFilter = (filter: string) => {
    setActiveFilters((current) =>
      current.includes(filter)
        ? current.filter((item) => item !== filter)
        : [...current, filter],
    );
  };

  return (
    <div className="space-y-8">
      <FilterBar activeFilters={activeFilters} onToggle={toggleFilter} />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {filteredResults.map((movie, index) => (
          <MovieCard key={movie.id} movie={movie} index={index} />
        ))}
      </div>
    </div>
  );
}
