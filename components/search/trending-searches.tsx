import { trendingSearches } from "@/lib/content";
import { MotionSection } from "@/components/ui/motion-section";
import { SectionHeading } from "@/components/ui/section-heading";

export function TrendingSearches() {
  return (
    <MotionSection className="pt-10 md:pt-16">
      <div className="container">
        <SectionHeading
          eyebrow="Trending Searches"
          title="What people are trying to feel tonight"
          description="Natural-language prompts built around context, company, pace, and weather."
        />
        <div className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-3">
          {trendingSearches.map((search) => (
            <button
              key={search}
              className="rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-white/78 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:bg-primary/10 hover:text-white"
              type="button"
            >
              {search}
            </button>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
