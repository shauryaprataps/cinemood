import type { Movie } from "@/types/app";
import { MovieCard } from "@/components/cards/movie-card";

export function PosterCarousel({ movies }: { movies: Movie[] }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-4">
      <div className="flex gap-4">
        {movies.map((movie) => (
          <div key={movie.id} className="w-72 shrink-0">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
}
