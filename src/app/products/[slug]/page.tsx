import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts, products } from "@/data/products";
import ProductDetail from "@/components/ProductDetail";
import ProductGrid from "@/components/ProductGrid";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  return (
    <main>
      <ProductDetail product={product} />
      {related.length > 0 && (
        <ProductGrid products={related} title="You May Also Like" />
      )}
    </main>
  );
}
