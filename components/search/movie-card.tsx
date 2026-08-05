"use client";

import Image from "next/image";
import { Bookmark, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import type { SearchRecommendation } from "@/types/search";
import { Button } from "@/components/ui/button";
import { MoodTags } from "@/components/search/mood-tags";

export function MovieCard({ movie, index }: { movie: SearchRecommendation; index: number }) {
  return (
    <motion.article
      className="group overflow-hidden rounded-brand border border-border bg-card shadow-card"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, delay: index * 0.045, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
    >
      <div className="relative aspect-[2/3] overflow-hidden">
        <Image
          src={movie.posterUrl}
          alt={`${movie.title} poster`}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-sm font-black text-black">
          {movie.moodMatch}% Match
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-sans text-xl font-semibold leading-tight text-white">
              {movie.title}
            </h3>
            <p className="mt-1 text-sm text-secondary">
              {movie.year} · {movie.runtime} · {movie.language}
            </p>
          </div>
          <span className="rounded-full border border-border px-3 py-1 text-xs font-semibold text-primary">
            {movie.contentType}
          </span>
        </div>
        <div className="mt-4">
          <MoodTags tags={movie.tags.slice(0, 4)} />
        </div>
        <p className="mt-4 line-clamp-3 text-sm leading-6 text-white/68">
          {movie.explanation}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button type="button" size="sm">
            View Details <ChevronRight className="h-4 w-4" />
          </Button>
          <Button type="button" variant="secondary" size="sm">
            <Bookmark className="h-4 w-4" /> Save
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
