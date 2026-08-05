import { FeaturedCollections } from "@/components/collections/featured-collections";
import { Footer } from "@/components/footer/footer";
import { Hero } from "@/components/hero/hero";
import { HowItWorks } from "@/components/how-it-works";
import { MoodGrid } from "@/components/search/mood-grid";
import { Testimonials } from "@/components/testimonials";
import { TrendingSearches } from "@/components/search/trending-searches";
import { Navbar } from "@/components/navbar/navbar";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-white">
      <Navbar />
      <Hero />
      <TrendingSearches />
      <FeaturedCollections />
      <MoodGrid />
      <HowItWorks />
      <Testimonials />
      <Footer />
    </main>
  );
}
