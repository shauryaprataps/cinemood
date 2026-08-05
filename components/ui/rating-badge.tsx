import { Star } from "lucide-react";

export function RatingBadge({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-primary/12 px-3 py-1 text-sm font-bold text-primary">
      <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
      {rating.toFixed(1)}
    </span>
  );
}
