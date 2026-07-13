"use client";

import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types";
import { formatKES } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const onSale = product.compareAtPrice && product.compareAtPrice > product.price;

  return (
    <div className="group relative flex flex-col">
      <div className="relative block aspect-[4/5] overflow-hidden bg-cream">
        <Link href={`/products/${product.slug}`} className="absolute inset-0 block">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </Link>
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="bg-ink px-2 py-1 text-[10px] font-bold uppercase tracking-widest2 text-paper">
              New
            </span>
          )}
          {onSale && (
            <span className="bg-glam-500 px-2 py-1 text-[10px] font-bold uppercase tracking-widest2 text-paper">
              Sale
            </span>
          )}
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            addToCart(product, 1, product.swatches?.[0]);
          }}
          className="absolute inset-x-3 bottom-3 translate-y-12 bg-ink py-2.5 text-center text-[11px] font-semibold uppercase tracking-widest2 text-paper opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-glam-500"
        >
          Quick Add
        </button>
      </div>

      <div className="mt-3.5">
        <p className="text-[11px] uppercase tracking-wide text-stone-400">{product.brand}</p>
        <Link href={`/products/${product.slug}`}>
          <h3 className="mt-0.5 text-[15px] font-medium text-ink hover:text-glam-500">
            {product.name}
          </h3>
        </Link>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="text-[15px] font-semibold text-ink">{formatKES(product.price)}</span>
          {onSale && (
            <span className="text-[13px] text-stone-400 line-through">
              {formatKES(product.compareAtPrice as number)}
            </span>
          )}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <Link href={`/products/${product.slug}`} className="text-[11px] font-semibold uppercase tracking-widest2 text-glam-500 hover:text-glam-600">
            View Details
          </Link>
        </div>
        {product.swatches && (
          <div className="mt-2 flex gap-1.5">
            {product.swatches.slice(0, 5).map((s) => (
              <span
                key={s}
                style={{ backgroundColor: s }}
                className="h-3.5 w-3.5 rounded-full border border-stone-200"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
