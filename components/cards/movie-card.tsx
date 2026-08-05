"use client";

import { Bookmark, Clock, Info, Play, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Movie } from "@/types/app";
import { Button } from "@/components/ui/button";
import { RatingBadge } from "@/components/ui/rating-badge";
import { useAppStore } from "@/store/use-app-store";
import { cn } from "@/lib/utils";

interface MovieCardProps {
  movie: Movie;
  compact?: boolean;
  explanation?: boolean;
}

export function MovieCard({ movie, compact, explanation }: MovieCardProps) {
  const savedMovieIds = useAppStore((state) => state.savedMovieIds);
  const toggleSavedMovie = useAppStore((state) => state.toggleSavedMovie);
  const isSaved = savedMovieIds.includes(movie.id);

  return (
    <motion.article
      className={cn(
        "group overflow-hidden rounded-brand border border-border bg-card shadow-card",
        compact && "grid grid-cols-[112px_1fr]",
      )}
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ duration: 0.25 }}
    >
      <Link
        href={`/movie/${movie.id}`}
        className={cn("relative block overflow-hidden", compact ? "min-h-full" : "aspect-[2/3]")}
      >
        <Image
          src={movie.posterUrl}
          alt={`${movie.title} poster`}
          fill
          sizes={compact ? "112px" : "(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-xs font-bold text-primary backdrop-blur">
          {movie.moodMatch}% match
        </span>
      </Link>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link href={`/movie/${movie.id}`} className="font-semibold text-white hover:text-primary">
              {movie.title}
            </Link>
            <p className="mt-1 text-sm text-secondary">
              {movie.year} · {movie.runtime} · {movie.language}
            </p>
          </div>
          <RatingBadge rating={movie.rating} />
        </div>
        {explanation ? (
          <p className="mt-4 line-clamp-3 text-sm leading-6 text-white/68">
            {movie.aiExplanation}
          </p>
        ) : null}
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => toggleSavedMovie(movie.id)}
            aria-pressed={isSaved}
          >
            <Bookmark className={cn("h-4 w-4", isSaved && "fill-current text-primary")} />
            Save
          </Button>
          <Button type="button" variant="ghost" size="sm">
            <Play className="h-4 w-4" />
            Trailer
          </Button>
          <Button type="button" variant="ghost" size="sm">
            <Info className="h-4 w-4" />
            Details
          </Button>
        </div>
        {!compact ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {movie.genres.slice(0, 2).map((genre) => (
              <span key={genre} className="rounded-full bg-white/[0.05] px-3 py-1 text-xs text-secondary">
                {genre}
              </span>
            ))}
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">
              <Sparkles className="h-3 w-3" /> AI fit
            </span>
          </div>
        ) : (
          <p className="mt-3 flex items-center gap-1 text-xs text-secondary">
            <Clock className="h-3.5 w-3.5" /> {movie.type === "series" ? "Series" : "Movie"}
          </p>
        )}
      </div>
    </motion.article>
  );
}
