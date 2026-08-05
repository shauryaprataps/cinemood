"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { collections } from "@/lib/content";
import { cn } from "@/lib/utils";
import { MotionSection } from "@/components/ui/motion-section";
import { SectionHeading } from "@/components/ui/section-heading";

export function FeaturedCollections() {
  return (
    <MotionSection id="collections">
      <div className="container">
        <SectionHeading
          eyebrow="Featured Collections"
          title="Curated by mood, not algorithmic noise"
          description="Editorial playlists for the moments when genre labels are too blunt."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {collections.map((collection, index) => (
            <motion.article
              key={collection.title}
              className={cn(
                "group relative min-h-[360px] overflow-hidden rounded-brand border border-border bg-gradient-to-br p-7 shadow-card",
                collection.gradient,
              )}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ scale: 1.018 }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(255,255,255,0.18),transparent_28%),linear-gradient(to_top,rgba(9,9,11,0.68),transparent_55%)]" />
              <div className="absolute right-8 top-8 grid h-14 w-14 place-items-center rounded-full border border-white/12 bg-white/[0.06] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                <ArrowUpRight className="h-6 w-6 text-primary" />
              </div>
              <div className="absolute left-0 right-0 top-16 flex gap-2 opacity-35">
                {Array.from({ length: 16 }).map((_, frame) => (
                  <span
                    key={frame}
                    className="h-24 flex-1 rounded-md bg-white/15"
                  />
                ))}
              </div>
              <div className="relative z-10 flex h-full min-h-[306px] flex-col justify-end">
                <span className="mb-4 w-fit rounded-full border border-white/12 bg-black/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  {collection.mood}
                </span>
                <h3 className="max-w-md text-4xl font-semibold leading-tight text-white">
                  {collection.title}
                </h3>
                <p className="mt-4 max-w-lg text-base leading-7 text-white/68">
                  {collection.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
