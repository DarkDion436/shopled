"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types";
import { formatKES } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

export default function ProductDetail({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [activeImage, setActiveImage] = useState(product.image);
  const [swatch, setSwatch] = useState(product.swatches?.[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const onSale = product.compareAtPrice && product.compareAtPrice > product.price;

  return (
    <div className="container-glamify grid gap-10 py-10 lg:grid-cols-2 lg:gap-16 lg:py-16">
      <div>
        <div className="relative aspect-[4/5] overflow-hidden bg-cream">
          <Image src={activeImage} alt={product.name} fill className="object-cover" priority />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {product.gallery.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveImage(img)}
              className={`relative aspect-square overflow-hidden bg-cream ring-1 transition ${
                activeImage === img ? "ring-glam-500" : "ring-stone-200"
              }`}
            >
              <Image src={img} alt={`${product.name} view ${i + 1}`} fill className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-widest2 text-stone-400">
          {product.brand}
        </p>
        <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">{product.name}</h1>

        <div className="mt-3 flex items-center gap-3">
          <div className="flex items-center gap-1 text-glam-500" aria-hidden>
            {"★★★★★".split("").map((s, i) => (
              <span key={i} className={i < Math.round(product.rating) ? "" : "text-stone-300"}>
                {s}
              </span>
            ))}
          </div>
          <span className="text-xs text-stone-500">
            {product.rating.toFixed(1)} ({product.reviews} reviews)
          </span>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <span className="text-2xl font-semibold text-ink">{formatKES(product.price)}</span>
          {onSale && (
            <span className="text-base text-stone-400 line-through">
              {formatKES(product.compareAtPrice as number)}
            </span>
          )}
        </div>

        <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-stone-600">
          {product.description}
        </p>

        <ul className="mt-5 space-y-2 text-sm text-stone-600">
          {product.details.map((d) => (
            <li key={d} className="flex gap-2.5">
              <span className="text-glam-500">—</span> {d}
            </li>
          ))}
        </ul>

        {product.swatches && (
          <div className="mt-7">
            <p className="mb-2.5 text-xs font-semibold uppercase tracking-widest2 text-stone-500">
              Shade
            </p>
            <div className="flex gap-2.5">
              {product.swatches.map((s) => (
                <button
                  key={s}
                  onClick={() => setSwatch(s)}
                  aria-label={`Select shade ${s}`}
                  style={{ backgroundColor: s }}
                  className={`h-8 w-8 rounded-full border-2 transition ${
                    swatch === s ? "border-glam-500" : "border-transparent"
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex items-center gap-4">
          <div className="flex items-center border border-stone-300">
            <button
              className="h-11 w-11 text-stone-600 hover:text-ink"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-10 text-center text-sm">{quantity}</span>
            <button
              className="h-11 w-11 text-stone-600 hover:text-ink"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <button
            onClick={() => {
              addToCart(product, quantity, swatch);
              setAdded(true);
              setTimeout(() => setAdded(false), 1800);
            }}
            className="btn-primary flex-1"
          >
            {added ? "Added to Bag ✓" : "Add to Bag"}
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <a
            href={`https://wa.me/254114481515?text=${encodeURIComponent(
              `Hello Glamify! I want to order ${product.name} x${quantity}${swatch ? ` in ${swatch}` : ""}. Please confirm availability and share the M-Pesa payment details.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center border border-green-600 px-4 py-3 text-center text-sm font-semibold uppercase tracking-widest2 text-green-700 transition hover:bg-green-50"
          >
            Order on WhatsApp
          </a>
          <Link href="/checkout" className="flex flex-1 items-center justify-center border border-stone-300 px-4 py-3 text-center text-sm font-semibold uppercase tracking-widest2 text-ink transition hover:border-ink">
            Checkout
          </Link>
        </div>

        <div className="mt-8 space-y-1.5 border-t border-stone-200 pt-6 text-xs text-stone-500">
          <p>✓ Free delivery on orders over KSh 5,000</p>
          <p>✓ Pay via M-Pesa on checkout</p>
          <p>✓ Easy 7-day returns</p>
        </div>
      </div>
    </div>
  );
}
