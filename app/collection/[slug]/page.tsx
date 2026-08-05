import { notFound } from "next/navigation";
import Image from "next/image";
import { AppShell } from "@/components/ui/app-shell";
import { CollectionView } from "@/components/collection/collection-view";
import { collections, movies } from "@/lib/mock-data";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params;
  const collection = collections.find((item) => item.slug === slug);

  if (!collection) notFound();

  const collectionMovies = collection.movieIds
    .map((id) => movies.find((movie) => movie.id === id))
    .filter((movie): movie is (typeof movies)[number] => Boolean(movie));

  return (
    <AppShell>
      <section className="relative overflow-hidden">
        <Image src={collection.coverUrl} alt="" fill priority sizes="100vw" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/78 to-background/30" />
        <div className="container relative z-10 py-20">
          <span className="rounded-full bg-primary/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
            {collection.mood}
          </span>
          <h1 className="mt-6 max-w-4xl text-balance text-5xl font-semibold leading-tight md:text-7xl">
            {collection.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-secondary">{collection.description}</p>
        </div>
      </section>
      <div className="container py-12">
        <CollectionView collection={collection} movies={collectionMovies.concat(movies.slice(0, 18))} />
      </div>
    </AppShell>
  );
}
