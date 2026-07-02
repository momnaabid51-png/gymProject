"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { categories } from "@/data/products";

const navLinks = [
  { label: "Shop All", href: "/shop" },
  ...categories.map((c) => ({
    label: c.name,
    href: `/shop?category=${c.slug}`,
  })),
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Sabna Gym home">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-primary text-white">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
          <path d="M20.57 14.86 22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z" />
        </svg>
      </span>
      <span className="text-lg font-bold tracking-tight text-ink">
        Sabna<span className="text-brand-primary">Gym</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const { itemCount } = useCart();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/shop?search=${encodeURIComponent(trimmed)}` : "/shop");
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="container-x flex items-center justify-between gap-4 py-3">
        <button
          className="lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <Logo />

        <form
          onSubmit={handleSearch}
          className="hidden flex-1 items-center lg:flex"
        >
          <label className="flex w-full max-w-md items-center gap-2 rounded-pill border border-gray-200 px-4 py-2 focus-within:border-brand-primary">
            <button type="submit" aria-label="Search" className="shrink-0">
              <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" d="m21 21-4.3-4.3" />
              </svg>
            </button>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search gym equipment"
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>
        </form>

        <div className="flex items-center gap-4">
          <Link href="/account" aria-label="Account" className="hidden sm:block">
            <svg className="h-6 w-6 text-ink" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4" />
              <path strokeLinecap="round" d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" />
            </svg>
          </Link>
          <Link href="/cart" aria-label="Cart" className="relative">
            <svg className="h-6 w-6 text-ink" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h15l-1.5 9h-12L6 6Zm0 0-.7-3H3" />
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
            </svg>
            <span
              className={`absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-brand-primary text-[11px] font-bold text-white transition-opacity ${
                itemCount > 0 ? "opacity-100" : "opacity-0"
              }`}
            >
              {itemCount}
            </span>
          </Link>
        </div>
      </div>

      <nav className="hidden border-t border-gray-100 lg:block">
        <div className="container-x flex items-center justify-center gap-7 py-2.5 text-sm font-semibold text-ink">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-brand-primary">
              {l.label}
            </Link>
          ))}
        </div>
      </nav>

      {open && (
        <nav className="border-t border-gray-100 lg:hidden">
          <div className="container-x flex flex-col gap-3 py-3 text-sm font-semibold text-ink">
            <form onSubmit={handleSearch}>
              <label className="flex items-center gap-2 rounded-pill border border-gray-200 px-4 py-2 focus-within:border-brand-primary">
                <button type="submit" aria-label="Search" className="shrink-0">
                  <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <circle cx="11" cy="11" r="7" />
                    <path strokeLinecap="round" d="m21 21-4.3-4.3" />
                  </svg>
                </button>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search gym equipment"
                  className="w-full bg-transparent text-sm font-normal outline-none"
                />
              </label>
            </form>
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="py-2 hover:text-brand-primary"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
