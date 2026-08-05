import Link from "next/link";
import { Film, Search, Sparkles } from "lucide-react";
import { navItems } from "@/lib/content";

export function Footer() {
  return (
    <footer id="about" className="border-t border-border bg-[#070708] py-14">
      <div className="container">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-[14px] bg-primary text-lg font-bold text-black">
                C
              </span>
              <span className="text-xl font-semibold text-white">CineMood</span>
            </Link>
            <p className="mt-5 max-w-sm leading-7 text-secondary">
              AI-powered discovery for movies and TV series based on mood,
              situation, and natural language.
            </p>
          </div>
          <div>
            <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Product
            </h3>
            <div className="mt-5 flex flex-col gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm text-secondary transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Signals
            </h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-secondary">
              <span className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" /> Mood-aware
              </span>
              <span className="flex items-center gap-2">
                <Search className="h-4 w-4 text-primary" /> Natural language
              </span>
              <span className="flex items-center gap-2">
                <Film className="h-4 w-4 text-primary" /> Cinema-first
              </span>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 text-sm text-secondary sm:flex-row sm:items-center sm:justify-between">
          <p>(c) 2026 CineMood. All rights reserved.</p>
          <p>Discover by mood, watch with intention.</p>
        </div>
      </div>
    </footer>
  );
}
