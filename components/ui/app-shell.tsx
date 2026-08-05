"use client";

import {
  Bookmark,
  Clock,
  FolderHeart,
  Home,
  Search,
  Settings,
  User,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types/app";

const navItems: NavItem[] = [
  { label: "Explore", href: "/dashboard", icon: Home },
  { label: "Search", href: "/search", icon: Search },
  { label: "Collections", href: "/collection/movies-that-feel-like-winter", icon: FolderHeart },
  { label: "Saved", href: "/saved", icon: Bookmark },
  { label: "History", href: "/history", icon: Clock },
  { label: "Settings", href: "/profile", icon: Settings },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background text-white">
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-72 border-r border-border bg-background/84 p-5 backdrop-blur-2xl lg:block">
        <Link href="/dashboard" className="mb-10 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-[14px] bg-primary text-lg font-bold text-black">
            C
          </span>
          <span className="text-xl font-semibold">CineMood</span>
        </Link>
        <nav className="space-y-2" aria-label="Application navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href.split("/")[1] ? `/${item.href.split("/")[1]}` : item.href));

            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-brand px-4 py-3 text-sm font-semibold text-secondary transition-all duration-300 hover:bg-white/[0.06] hover:text-white",
                  isActive && "bg-primary/12 text-primary",
                )}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-5 left-5 right-5 rounded-brand border border-border bg-card p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-primary/15 text-primary">
              <User className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">Maya Kapoor</p>
              <p className="text-xs text-secondary">Premium preview</p>
            </div>
          </div>
        </div>
      </aside>

      <header className="sticky top-0 z-30 border-b border-border bg-background/78 px-4 py-4 backdrop-blur-2xl lg:hidden">
        <div className="flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-[14px] bg-primary text-base font-bold text-black">
              C
            </span>
            <span className="font-semibold">CineMood</span>
          </Link>
          <Link href="/profile" aria-label="Open profile">
            <User className="h-5 w-5 text-primary" />
          </Link>
        </div>
      </header>

      <main className="pb-24 lg:ml-72 lg:pb-0">{children}</main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/88 px-2 py-2 backdrop-blur-2xl lg:hidden">
        <div className="grid grid-cols-5 gap-1">
          {navItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[11px] font-semibold text-secondary",
                  isActive && "bg-primary/12 text-primary",
                )}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
