"use client";

import { motion } from "framer-motion";
import type { Movie } from "@/types/app";
import { MovieCard } from "@/components/cards/movie-card";

export function RecommendationCard({ movie, index }: { movie: Movie; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
    >
      <MovieCard movie={movie} explanation />
    </motion.div>
  );
}
