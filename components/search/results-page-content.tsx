"use client";

import { motion } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import { EmptyState } from "@/components/search/empty-state";
import { Navigation } from "@/components/search/navigation";
import { RecentSearches } from "@/components/search/recent-searches";
import { ResultsGrid } from "@/components/search/results-grid";
import { SearchBar } from "@/components/search/search-bar";

function getReasonHeading(query: string) {
  const lower = query.toLowerCase();

  if (lower.includes("eat") || lower.includes("dinner") || lower.includes("food")) {
    return "Because you're eating dinner...";
  }

  if (lower.includes("rain")) return "Because it feels rainy tonight...";
  if (lower.includes("breakup") || lower.includes("cry")) return "Because you need something emotionally honest...";
  if (lower.includes("family")) return "Because you're watching with family...";

  return "Because of the mood you described...";
}

export function ResultsPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get("q") ?? "";
  const priorities = ["Relaxed", "Easy to follow", "Great while eating", "Comforting"];

  return (
    <main className="min-h-screen bg-background text-white">
      <Navigation />
      <div className="sticky top-20 z-30 border-b border-border bg-background/82 py-4 backdrop-blur-2xl">
        <div className="container">
          <SearchBar initialValue={query} compact />
        </div>
      </div>

      <div className="container py-10 md:py-14">
        {!query ? (
          <EmptyState />
        ) : (
          <div className="space-y-10">
            <motion.section
              className="rounded-[32px] border border-border bg-surface p-6 shadow-card md:p-10"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                AI Recommendations
              </p>
              <h1 className="mt-5 text-balance text-4xl font-semibold leading-tight md:text-6xl">
                {getReasonHeading(query)}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-secondary">
                We prioritized movies that are
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {priorities.map((priority) => (
                  <span
                    key={priority}
                    className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary"
                  >
                    <Check className="h-4 w-4" />
                    {priority}
                  </span>
                ))}
              </div>
            </motion.section>

            <section>
              <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 className="font-sans text-2xl font-semibold md:text-3xl">
                    Recent Searches
                  </h2>
                  <p className="mt-2 text-sm text-secondary">
                    Re-run a nearby mood or refine the current result set.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => router.push("/search")}
                  className="w-fit rounded-full border border-border px-4 py-2 text-sm font-semibold text-white/72 transition-colors hover:border-primary/35 hover:text-primary"
                >
                  Start over
                </button>
              </div>
              <RecentSearches />
            </section>

            <ResultsGrid />
          </div>
        )}
      </div>
    </main>
  );
}
