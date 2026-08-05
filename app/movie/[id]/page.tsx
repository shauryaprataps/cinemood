import { notFound } from "next/navigation";
import Image from "next/image";
import { Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/ui/app-shell";
import { Button } from "@/components/ui/button";
import { RatingBadge } from "@/components/ui/rating-badge";
import { SectionTitle } from "@/components/ui/section-title";
import { MovieCard } from "@/components/cards/movie-card";
import { movies } from "@/lib/mock-data";

interface MoviePageProps {
  params: Promise<{ id: string }>;
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;
  const movie = movies.find((item) => item.id === id);

  if (!movie) notFound();

  const similar = movies.filter((item) => item.id !== movie.id).slice(0, 8);

  return (
    <AppShell>
      <section className="relative min-h-[620px] overflow-hidden">
        <Image src={movie.backdropUrl} alt="" fill priority sizes="100vw" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/72 to-background/30" />
        <div className="container relative z-10 grid gap-8 py-12 md:grid-cols-[280px_1fr] md:py-20">
          <Image src={movie.posterUrl} alt={`${movie.title} poster`} width={280} height={420} className="aspect-[2/3] w-full max-w-[280px] rounded-brand object-cover shadow-card" />
          <div className="flex flex-col justify-end">
            <div className="flex flex-wrap items-center gap-3">
              <RatingBadge rating={movie.rating} />
              <span className="rounded-full bg-primary/12 px-3 py-1 text-sm font-bold text-primary">{movie.moodMatch}% Mood Match</span>
              <span className="text-sm text-secondary">{movie.runtime}</span>
            </div>
            <h1 className="mt-6 text-balance text-5xl font-semibold leading-tight md:text-7xl">{movie.title}</h1>
            <p className="mt-4 text-secondary">{movie.year} · {movie.language} · {movie.genres.join(", ")}</p>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/76">{movie.overview}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button><Play className="h-5 w-5" /> Watch Trailer</Button>
              <Button variant="secondary"><Sparkles className="h-5 w-5" /> Save Recommendation</Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container space-y-12 pb-16">
        <section className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="rounded-brand border border-border bg-card p-7">
            <h2 className="font-sans text-2xl font-semibold">AI Recommendation Explanation</h2>
            <p className="mt-4 leading-8 text-secondary">{movie.aiExplanation}</p>
            <div className="mt-6 space-y-3">
              {movie.recommendedBecause.map((reason) => (
                <p key={reason} className="rounded-2xl bg-white/[0.04] p-4 text-sm text-white/76">{reason}</p>
              ))}
            </div>
          </article>
          <article className="rounded-brand border border-border bg-card p-7">
            <h2 className="font-sans text-2xl font-semibold">Credits</h2>
            <p className="mt-5 text-sm text-secondary">Director</p>
            <p className="mt-1 font-semibold">{movie.director}</p>
            <p className="mt-5 text-sm text-secondary">Cast</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {movie.cast.map((person) => <span key={person} className="rounded-full bg-white/[0.05] px-3 py-1 text-sm">{person}</span>)}
            </div>
            <p className="mt-5 text-sm text-secondary">Streaming Platforms</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {movie.platforms.map((platform) => <span key={platform} className="rounded-full border border-border px-3 py-1 text-sm text-primary">{platform}</span>)}
            </div>
          </article>
        </section>

        <section className="rounded-brand border border-border bg-surface p-6">
          <SectionTitle title="Trailer" subtitle={movie.trailerLabel} />
          <div className="mt-6 grid aspect-video place-items-center rounded-brand border border-border bg-black/40">
            <Button><Play className="h-5 w-5" /> Play Trailer</Button>
          </div>
        </section>

        <section>
          <SectionTitle title="Similar Movies" subtitle="Recommended because they share tone, pace, or emotional texture." />
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {similar.map((item) => <MovieCard key={item.id} movie={item} />)}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
