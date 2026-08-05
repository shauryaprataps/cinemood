"use client";

import { ArrowUpRight, Bookmark } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { CineCollection } from "@/types/app";
import { useAppStore } from "@/store/use-app-store";
import { cn } from "@/lib/utils";

export function CollectionCard({ collection }: { collection: CineCollection }) {
  const savedCollectionSlugs = useAppStore((state) => state.savedCollectionSlugs);
  const toggleSavedCollection = useAppStore((state) => state.toggleSavedCollection);
  const isSaved = savedCollectionSlugs.includes(collection.slug);

  return (
    <motion.article
      className={cn(
        "group relative min-h-[270px] overflow-hidden rounded-brand border border-border bg-gradient-to-br p-6 shadow-card",
        collection.gradient,
      )}
      whileHover={{ y: -5, scale: 1.01 }}
    >
      <Image
        src={collection.coverUrl}
        alt=""
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="absolute inset-0 h-full w-full object-cover opacity-18 transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-black/45 to-transparent" />
      <button
        type="button"
        onClick={() => toggleSavedCollection(collection.slug)}
        className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-black/30 text-white backdrop-blur transition-colors hover:text-primary"
        aria-label={`Save ${collection.title}`}
        aria-pressed={isSaved}
      >
        <Bookmark className={cn("h-5 w-5", isSaved && "fill-current text-primary")} />
      </button>
      <Link href={`/collection/${collection.slug}`} className="relative z-10 flex h-full min-h-[222px] flex-col justify-end">
        <span className="mb-4 w-fit rounded-full bg-primary/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-primary">
          {collection.mood}
        </span>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="max-w-sm text-3xl font-semibold leading-tight text-white">
              {collection.title}
            </h3>
            <p className="mt-3 line-clamp-2 text-sm leading-6 text-white/68">
              {collection.description}
            </p>
          </div>
          <ArrowUpRight className="h-6 w-6 shrink-0 text-primary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
      </Link>
    </motion.article>
  );
}
