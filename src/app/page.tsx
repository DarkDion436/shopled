import Hero from "@/components/Hero";
import CategoryShowcase from "@/components/CategoryShowcase";
import ProductGrid from "@/components/ProductGrid";
import PromoBanner from "@/components/PromoBanner";
import { products } from "@/data/products";

export default function Home() {
  const bestsellers = products.filter((p) => p.bestseller);

  return (
    <main>
      <Hero />
      <CategoryShowcase />
      <ProductGrid
        products={bestsellers}
        title="Bestsellers"
        description="The products our customers keep coming back for."
      />
      <PromoBanner />
      <ProductGrid
        products={products.filter((p) => p.isNew)}
        title="New In"
        description="Fresh drops, restocked shelves and the latest from Glamify Lab."
      />
    </main>
  );
}
