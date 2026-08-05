"use client";

import { Grid2X2, List, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { CollectionCard } from "@/components/cards/collection-card";
import { MovieCard } from "@/components/cards/movie-card";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionTitle } from "@/components/ui/section-title";
import { collections, movies } from "@/lib/mock-data";
import { useAppStore } from "@/store/use-app-store";
import { cn } from "@/lib/utils";

export function SavedView() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"Movies" | "Series" | "Collections">("Movies");
  const [sort, setSort] = useState("Mood Match");
  const savedMovieIds = useAppStore((state) => state.savedMovieIds);
  const savedCollectionSlugs = useAppStore((state) => state.savedCollectionSlugs);
  const viewMode = useAppStore((state) => state.viewMode);
  const setViewMode = useAppStore((state) => state.setViewMode);

  const savedMovies = useMemo(() => {
    return movies
      .filter((movie) => savedMovieIds.includes(movie.id))
      .filter((movie) => (tab === "Series" ? movie.type === "series" : tab === "Movies" ? movie.type === "movie" : true))
      .filter((movie) => movie.title.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => (sort === "Newest" ? b.year - a.year : b.moodMatch - a.moodMatch));
  }, [query, savedMovieIds, sort, tab]);

  const savedCollections = collections.filter((collection) =>
    savedCollectionSlugs.includes(collection.slug) &&
    collection.title.toLowerCase().includes(query.toLowerCase()),
  );

  const tabs = ["Movies", "Series", "Collections"] as const;

  return (
    <div className="space-y-8">
      <SectionTitle title="Saved" subtitle="Your watchlist, collections, and future plans." />
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="glass-panel flex min-h-14 flex-1 items-center gap-3 rounded-brand px-4">
          <Search className="h-5 w-5 text-primary" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search saved titles..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-secondary"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-brand border border-border bg-card px-4 py-3 text-sm">
            <option>Mood Match</option>
            <option>Newest</option>
          </select>
          <button type="button" onClick={() => setViewMode("grid")} className={cn("grid h-12 w-12 place-items-center rounded-brand border border-border", viewMode === "grid" && "bg-primary/12 text-primary")}>
            <Grid2X2 className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => setViewMode("list")} className={cn("grid h-12 w-12 place-items-center rounded-brand border border-border", viewMode === "list" && "bg-primary/12 text-primary")}>
            <List className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        {tabs.map((item) => (
          <button key={item} type="button" onClick={() => setTab(item)} className={cn("rounded-full border border-border px-4 py-2 text-sm font-semibold text-secondary", tab === item && "border-primary/40 bg-primary/12 text-primary")}>
            {item}
          </button>
        ))}
      </div>

      {tab === "Collections" ? (
        savedCollections.length ? (
          <div className="grid gap-5 lg:grid-cols-2">
            {savedCollections.map((collection) => <CollectionCard key={collection.slug} collection={collection} />)}
          </div>
        ) : (
          <EmptyState title="No saved collections" description="Save editorial collections and they will appear here." />
        )
      ) : savedMovies.length ? (
        <div className={cn("grid gap-5", viewMode === "grid" ? "md:grid-cols-2 xl:grid-cols-4" : "grid-cols-1")}>
          {savedMovies.map((movie) => <MovieCard key={movie.id} movie={movie} compact={viewMode === "list"} />)}
        </div>
      ) : (
        <EmptyState title="Nothing saved yet" description="Save movies, series, or collections while exploring CineMood." />
      )}
    </div>
  );
}
