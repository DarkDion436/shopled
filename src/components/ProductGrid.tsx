"use client";

import { useMemo, useState } from "react";
import { Product } from "@/types";
import ProductCard from "./ProductCard";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

const sortOptions: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "price-asc", label: "Price: Low to High" },
  { key: "price-desc", label: "Price: High to Low" },
  { key: "rating", label: "Top Rated" },
];

export default function ProductGrid({
  products,
  title,
  description,
}: {
  products: Product[];
  title: string;
  description?: string;
}) {
  const [sort, setSort] = useState<SortKey>("featured");
  const [open, setOpen] = useState(false);

  const sorted = useMemo(() => {
    const list = [...products];
    switch (sort) {
      case "price-asc":
        return list.sort((a, b) => a.price - b.price);
      case "price-desc":
        return list.sort((a, b) => b.price - a.price);
      case "rating":
        return list.sort((a, b) => b.rating - a.rating);
      default:
        return list.sort((a, b) => Number(b.bestseller) - Number(a.bestseller));
    }
  }, [products, sort]);

  return (
    <section className="container-glamify py-14 lg:py-20">
      <div className="mb-8 flex flex-col gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl text-ink sm:text-4xl">{title}</h1>
          {description && <p className="mt-2 max-w-xl text-sm text-stone-500">{description}</p>}
          <p className="mt-2 text-xs uppercase tracking-widest2 text-stone-400">
            {products.length} products
          </p>
        </div>

        <div className="relative shrink-0">
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-2 border border-stone-300 px-4 py-2.5 text-xs font-semibold uppercase tracking-widest2 text-ink hover:border-ink"
          >
            Sort: {sortOptions.find((o) => o.key === sort)?.label}
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className={open ? "rotate-180" : ""}>
              <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>
          {open && (
            <ul className="absolute right-0 z-20 mt-1 w-48 border border-stone-200 bg-paper shadow-panel">
              {sortOptions.map((o) => (
                <li key={o.key}>
                  <button
                    onClick={() => {
                      setSort(o.key);
                      setOpen(false);
                    }}
                    className={`block w-full px-4 py-2.5 text-left text-xs uppercase tracking-wide hover:bg-cream ${
                      sort === o.key ? "text-glam-500" : "text-stone-600"
                    }`}
                  >
                    {o.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {sorted.length === 0 ? (
        <p className="py-16 text-center text-sm text-stone-500">
          No products found in this category yet — check back soon.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {sorted.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
