import { AppShell } from "@/components/ui/app-shell";
import { SectionTitle } from "@/components/ui/section-title";
import { SearchBar } from "@/components/ui/search-bar";
import { MoodChip } from "@/components/ui/mood-chip";
import { MovieCard } from "@/components/cards/movie-card";
import { CollectionCard } from "@/components/cards/collection-card";
import { PosterCarousel } from "@/components/cards/poster-carousel";
import { collections, movies, recentSearches } from "@/lib/mock-data";

const moods = ["Cozy", "Rainy Day", "Late Night", "Comfort", "Mind Bending", "Dinner"];

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="container py-8 md:py-12">
        <section className="rounded-[32px] border border-border bg-surface p-6 shadow-card md:p-10">
          <p className="text-sm font-semibold text-primary">Good Evening 👋</p>
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight md:text-6xl">
            What are you in the mood for?
          </h1>
          <div className="mt-8 max-w-4xl">
            <SearchBar placeholder="Describe your mood, situation, or watch-night energy..." large />
          </div>
        </section>

        <section className="mt-12">
          <SectionTitle title="Recent Searches" subtitle="Jump back into prompts you have tried before." />
          <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {recentSearches.slice(0, 8).map((search) => (
              <article key={search.id} className="rounded-brand border border-border bg-card p-4">
                <p className="line-clamp-2 text-sm font-semibold text-white">{search.prompt}</p>
                <p className="mt-3 text-xs text-secondary">{search.mood} · {search.results} results · {search.createdAt}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <SectionTitle title="Trending Moods" />
          <div className="mt-5 flex flex-wrap gap-3">
            {moods.map((mood) => <MoodChip key={mood} label={mood} />)}
          </div>
        </section>

        <section className="mt-12">
          <SectionTitle title="Continue Watching" subtitle="A few stories waiting for your next quiet window." />
          <div className="mt-6">
            <PosterCarousel movies={movies.slice(80, 88)} />
          </div>
        </section>

        <section className="mt-12">
          <SectionTitle title="Recommended Tonight" subtitle="Built from your recent comfort, food, and late-night signals." />
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {movies.slice(8, 16).map((movie) => <MovieCard key={movie.id} movie={movie} />)}
          </div>
        </section>

        <section className="mt-12">
          <SectionTitle title="Popular Collections" />
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            {collections.slice(0, 4).map((collection) => (
              <CollectionCard key={collection.slug} collection={collection} />
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
