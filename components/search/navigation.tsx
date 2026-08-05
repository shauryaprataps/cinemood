import Link from "next/link";

export function Navigation() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/78 backdrop-blur-2xl">
      <nav className="container flex h-20 items-center justify-between" aria-label="Search navigation">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-[14px] bg-primary text-base font-bold text-black">
            C
          </span>
          <span className="font-semibold text-white">CineMood</span>
        </Link>
        <div className="flex items-center gap-5 text-sm font-semibold text-secondary">
          <Link href="/search" className="transition-colors hover:text-white">
            Search
          </Link>
          <Link href="/dashboard" className="hidden transition-colors hover:text-white sm:block">
            Dashboard
          </Link>
        </div>
      </nav>
    </header>
  );
}
