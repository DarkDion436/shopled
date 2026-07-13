import { notFound } from "next/navigation";
import ProductGrid from "@/components/ProductGrid";
import { products } from "@/data/products";
import { categories } from "@/data/categories";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = categories.find((c) => c.slug === params.slug);
  if (!category) notFound();

  const filtered =
    params.slug === "all"
      ? products
      : products.filter((p) => p.category === params.slug);

  return (
    <main>
      <ProductGrid
        products={filtered}
        title={category.label}
        description={
          params.slug === "all"
            ? "Every product in the Glamify edit, in one place."
            : `Explore our full range of ${category.label.toLowerCase()}.`
        }
      />
    </main>
  );
}
