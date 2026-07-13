"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { categories } from "@/data/categories";

export default function Header() {
  const { itemCount, openCart } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-paper/95 backdrop-blur">
      <div className="container-glamify flex h-20 items-center justify-between gap-4">
        {/* Mobile menu toggle */}
        <button
          className="flex h-10 w-10 items-center justify-center lg:hidden"
          aria-label="Open menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="relative block h-4 w-6">
            <span className="absolute left-0 top-0 h-[1.5px] w-full bg-ink" />
            <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-ink" />
            <span className="absolute left-0 bottom-0 h-[1.5px] w-full bg-ink" />
          </span>
        </button>

        <Link href="/" className="shrink-0" onClick={() => setMenuOpen(false)}>
          <span className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            GLAM<span className="text-glam-500">IFY</span>
          </span>
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-8 lg:flex">
          <Link
            href="/shop"
            className="swipe-underline text-[13px] font-semibold uppercase tracking-widest2 text-stone-600 transition-colors hover:text-ink"
          >
            Shop
          </Link>
          {categories.slice(1).map((c) => (
            <Link
              key={c.slug}
              href={`/shop?category=${c.slug}`}
              className="swipe-underline text-[13px] font-semibold uppercase tracking-widest2 text-stone-600 transition-colors hover:text-ink"
            >
              {c.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <button
            aria-label="Search"
            className="flex h-10 w-10 items-center justify-center text-ink transition-colors hover:text-glam-500"
            onClick={() => setSearchOpen((v) => !v)}
          >
            <svg width="19" height="19" viewBox="0 0 19 19" fill="none">
              <circle cx="8.2" cy="8.2" r="6.7" stroke="currentColor" strokeWidth="1.4" />
              <line x1="13.1" y1="13.4" x2="18" y2="18.2" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>

          <Link
            href="/account"
            className="hidden h-10 w-10 items-center justify-center text-ink transition-colors hover:text-glam-500 sm:flex"
            aria-label="Account"
          >
            <svg width="19" height="19" viewBox="0 0 19 19" fill="none">
              <circle cx="9.5" cy="5.6" r="3.4" stroke="currentColor" strokeWidth="1.4" />
              <path d="M2.5 17.5c1-3.6 4-5.5 7-5.5s6 1.9 7 5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </Link>

          <button
            aria-label="Open bag"
            onClick={openCart}
            className="relative flex h-10 w-10 items-center justify-center text-ink transition-colors hover:text-glam-500"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M5 6.5h10l.8 11.5a1.5 1.5 0 0 1-1.5 1.6H5.7a1.5 1.5 0 0 1-1.5-1.6L5 6.5Z"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path d="M7.3 6.2v-1a2.7 2.7 0 1 1 5.4 0v1" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-glam-500 px-1 text-[10px] font-bold leading-none text-paper">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-stone-200 bg-paper">
          <div className="container-glamify flex h-16 items-center gap-3">
            <svg width="18" height="18" viewBox="0 0 19 19" fill="none" className="shrink-0 text-stone-400">
              <circle cx="8.2" cy="8.2" r="6.7" stroke="currentColor" strokeWidth="1.4" />
              <line x1="13.1" y1="13.4" x2="18" y2="18.2" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            <input
              autoFocus
              type="text"
              placeholder="Search for lipstick, serum, mascara…"
              className="h-full w-full bg-transparent text-base text-ink placeholder:text-stone-400 focus:outline-none"
            />
          </div>
        </div>
      )}

      {menuOpen && (
        <nav className="border-t border-stone-200 bg-paper lg:hidden">
          <ul className="container-glamify flex flex-col divide-y divide-stone-200 py-2">
            <li>
              <Link
                href="/shop"
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-sm font-semibold uppercase tracking-widest2 text-stone-700"
              >
                Shop
              </Link>
            </li>
            {categories.slice(1).map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/shop?category=${c.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-sm font-semibold uppercase tracking-widest2 text-stone-700"
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
