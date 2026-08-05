"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import { LoadingSequence } from "@/components/search/loading-sequence";
import { RecentSearches } from "@/components/search/recent-searches";
import { SearchBar } from "@/components/search/search-bar";
import { searchSuggestions } from "@/lib/search-mock-data";

export function SearchWorkspace() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get("q") ?? "";

  useEffect(() => {
    if (!query) return;

    const timeout = window.setTimeout(() => {
      router.push(`/results?q=${encodeURIComponent(query)}`);
    }, 2100);

    return () => window.clearTimeout(timeout);
  }, [query, router]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-white">
      <div className="absolute left-1/2 top-16 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/12 blur-[90px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-white/[0.06] blur-[110px]" />
      <div className="container relative z-10 flex min-h-screen items-center py-24">
        <motion.section
          className="mx-auto w-full max-w-4xl text-center"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            CineMood AI Search
          </p>
          <h1 className="mt-5 text-balance text-5xl font-semibold leading-tight md:text-7xl">
            What are you in the mood for?
          </h1>
          <div className="mx-auto mt-9 max-w-3xl">
            <SearchBar initialValue={query} autoFocus={!query} />
          </div>

          {query ? (
            <motion.div
              className="mt-10"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <LoadingSequence />
            </motion.div>
          ) : (
            <>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                {searchSuggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() =>
                      router.push(`/search?q=${encodeURIComponent(suggestion.replace(/^[^ ]+ /, ""))}`)
                    }
                    className="rounded-full border border-border bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white/76 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-primary/10 hover:text-white"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <div className="mt-10 text-left">
                <p className="mb-4 text-center text-sm font-semibold text-secondary">
                  Recent searches
                </p>
                <RecentSearches />
              </div>
            </>
          )}
        </motion.section>
      </div>
    </main>
  );
}
