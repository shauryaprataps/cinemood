import { RotateCcw } from "lucide-react";
import { AppShell } from "@/components/ui/app-shell";
import { Button } from "@/components/ui/button";
import { MovieCard } from "@/components/cards/movie-card";
import { SectionTitle } from "@/components/ui/section-title";
import { movies, recommendationPrompts, recentSearches } from "@/lib/mock-data";

export default function HistoryPage() {
  return (
    <AppShell>
      <div className="container space-y-12 py-8 md:py-12">
        <SectionTitle title="History" subtitle="Recent prompts, recommendations, and viewed titles." />

        <section>
          <SectionTitle title="Recent Prompts" />
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {recommendationPrompts.slice(0, 8).map((prompt) => (
              <article key={prompt.id} className="rounded-brand border border-border bg-card p-5">
                <p className="font-semibold">{prompt.prompt}</p>
                <p className="mt-2 text-sm text-secondary">Intent: {prompt.intent}</p>
                <Button variant="secondary" size="sm" className="mt-5">
                  <RotateCcw className="h-4 w-4" /> Re-run prompt
                </Button>
              </article>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Recent Recommendations" />
          <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {recentSearches.slice(8, 16).map((search) => (
              <article key={search.id} className="rounded-brand border border-border bg-surface p-4">
                <p className="line-clamp-2 text-sm font-semibold">{search.prompt}</p>
                <p className="mt-3 text-xs text-secondary">{search.results} recommendations · {search.createdAt}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Last Viewed Movies" />
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {movies.slice(20, 28).map((movie) => <MovieCard key={movie.id} movie={movie} />)}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
