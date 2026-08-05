"use client";

import { useRouter } from "next/navigation";
import { recentSearchChips } from "@/lib/search-mock-data";

export function RecentSearches() {
  const router = useRouter();

  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-2">
      <div className="flex gap-3">
        {recentSearchChips.map((search) => (
          <button
            key={search}
            type="button"
            onClick={() => router.push(`/search?q=${encodeURIComponent(search)}`)}
            className="shrink-0 rounded-full border border-border bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white/76 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-primary/10 hover:text-white"
          >
            {search}
          </button>
        ))}
      </div>
    </div>
  );
}
