"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import Link from "next/link";
import { navItems } from "@/lib/content";
import { cn } from "@/lib/utils";
import { useScrollThreshold } from "@/hooks/use-scroll-threshold";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const isScrolled = useScrollThreshold(20);

  return (
    <motion.header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-500",
        isScrolled
          ? "border-b border-border bg-background/72 shadow-card backdrop-blur-2xl"
          : "bg-transparent",
      )}
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <nav
        className="container flex h-20 items-center justify-between"
        aria-label="Main navigation"
      >
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-[14px] border border-primary/30 bg-primary/15 text-lg font-bold text-primary transition-transform duration-300 group-hover:scale-105">
            C
          </span>
          <span className="text-lg font-semibold tracking-wide text-white">
            CineMood
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-white/68 transition-colors duration-300 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open search"
            className="hidden rounded-full sm:inline-flex"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </Button>
          <Button variant="secondary" className="hidden sm:inline-flex">
            Sign In
          </Button>
          <Button>Get Started</Button>
        </div>
      </nav>
    </motion.header>
  );
}
