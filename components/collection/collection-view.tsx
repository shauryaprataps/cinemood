"use client";

import { useMemo, useState } from "react";
import type { CineCollection, Movie } from "@/types/app";
import { MoodChip } from "@/components/ui/mood-chip";
import { MovieCard } from "@/components/cards/movie-card";

interface CollectionViewProps {
  collection: CineCollection;
  movies: Movie[];
}

export function CollectionView({ collection, movies }: CollectionViewProps) {
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("Mood Match");
  const [visible, setVisible] = useState(12);
  const filters = ["All", "Movie", "Series", "English", "Drama", "Comfort"];

  const filteredMovies = useMemo(() => {
    const list = movies.filter((movie) => {
      if (filter === "All") return true;
      if (filter === "Movie") return movie.type === "movie";
      if (filter === "Series") return movie.type === "series";
      return movie.language === filter || movie.genres.includes(filter);
    });

    return [...list].sort((a, b) =>
      sort === "Newest" ? b.year - a.year : b.moodMatch - a.moodMatch,
    );
  }, [filter, movies, sort]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap gap-3">
          {filters.map((item) => (
            <MoodChip key={item} label={item} active={filter === item} onClick={() => setFilter(item)} />
          ))}
        </div>
        <select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          className="rounded-brand border border-border bg-card px-4 py-3 text-sm text-white outline-none"
          aria-label="Sort collection"
        >
          <option>Mood Match</option>
          <option>Newest</option>
        </select>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {filteredMovies.slice(0, visible).map((movie) => <MovieCard key={movie.id} movie={movie} />)}
      </div>
      {visible < filteredMovies.length ? (
        <button
          type="button"
          onClick={() => setVisible((count) => count + 8)}
          className="mx-auto block rounded-brand border border-border bg-white/[0.04] px-6 py-3 font-semibold text-white transition-colors hover:bg-primary/10 hover:text-primary"
        >
          Load more from {collection.title}
        </button>
      ) : null}
    </div>
  );
}
