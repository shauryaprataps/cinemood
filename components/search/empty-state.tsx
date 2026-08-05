import { CollectionCard } from "@/components/cards/collection-card";
import { MoodChip } from "@/components/ui/mood-chip";
import { MovieCard } from "@/components/search/movie-card";
import {
  emptyStateCollections,
  emptyStateMoods,
  searchRecommendations,
} from "@/lib/search-mock-data";

export function EmptyState() {
  return (
    <div className="space-y-12">
      <section>
        <h2 className="font-sans text-2xl font-semibold">Popular Searches</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {["Cozy dinner movie", "Rainy Sunday", "Movie for family", "Beautiful slow film"].map(
            (item) => (
              <div key={item} className="rounded-brand border border-border bg-card p-5">
                <p className="font-semibold text-white">{item}</p>
                <p className="mt-2 text-sm text-secondary">Popular right now</p>
              </div>
            ),
          )}
        </div>
      </section>
      <section>
        <h2 className="font-sans text-2xl font-semibold">Trending Collections</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {emptyStateCollections.map((collection) => (
            <CollectionCard key={collection.slug} collection={collection} />
          ))}
        </div>
      </section>
      <section>
        <h2 className="font-sans text-2xl font-semibold">Discover by Mood</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {emptyStateMoods.map((mood) => (
            <MoodChip key={mood} label={mood} />
          ))}
        </div>
      </section>
      <section>
        <h2 className="font-sans text-2xl font-semibold">Recently Loved</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {searchRecommendations.slice(0, 4).map((movie, index) => (
            <MovieCard key={movie.id} movie={movie} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
