"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

function ShopPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");

  useEffect(() => {
    const categoryParam = searchParams.get("category");
    const nextCategory =
      categoryParam && categories.some((category) => category.slug === categoryParam)
        ? categoryParam
        : "all";

    setActiveCategory(nextCategory);
  }, [searchParams]);

  const updateCategory = (nextCategory: string) => {
    setActiveCategory(nextCategory);

    const params = new URLSearchParams(searchParams.toString());
    if (nextCategory === "all") {
      params.delete("category");
    } else {
      params.set("category", nextCategory);
    }

    const nextPath = params.toString() ? `/shop?${params.toString()}` : "/shop";
    router.replace(nextPath, { scroll: false });
  };

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const categoryMatch = activeCategory === "all" || product.category === activeCategory;
      const searchMatch =
        query.trim().length === 0 ||
        `${product.name} ${product.brand} ${product.description}`
          .toLowerCase()
          .includes(query.toLowerCase());
      return categoryMatch && searchMatch;
    });

    const sorted = [...filtered];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      default:
        sorted.sort((a, b) => Number(b.bestseller) - Number(a.bestseller));
    }

    return sorted;
  }, [activeCategory, query, sort]);

  return (
    <main className="container-glamify py-12 lg:py-16">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest2 text-glam-500">Shop</p>
          <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">Curated beauty for every routine</h1>
          <p className="mt-3 max-w-2xl text-sm text-stone-600">
            Browse every category, filter by mood or need, and order directly on WhatsApp with M-Pesa support.
          </p>
        </div>
        <div className="rounded-full border border-stone-200 bg-paper px-4 py-3 text-sm text-stone-500">
          {visibleProducts.length} products available
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-stone-200 bg-cream/60 p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.slug}
              onClick={() => updateCategory(category.slug)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeCategory === category.slug
                  ? "bg-ink text-paper"
                  : "bg-paper text-stone-600 hover:bg-stone-100"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products"
            className="border border-stone-300 bg-paper px-3 py-2.5 text-sm focus:border-ink"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="border border-stone-300 bg-paper px-3 py-2.5 text-sm focus:border-ink"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {visibleProducts.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-stone-300 bg-paper p-10 text-center">
          <h2 className="font-display text-2xl text-ink">No products match this filter</h2>
          <p className="mt-2 text-sm text-stone-500">Try a broader search or browse a different category.</p>
          <Link
            href="/shop"
            onClick={() => {
              setQuery("");
              updateCategory("all");
            }}
            className="btn-outline mt-5 inline-flex"
          >
            Reset Filters
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container-glamify py-12 lg:py-16">Loading products…</div>}>
      <ShopPageContent />
    </Suspense>
  );
}
