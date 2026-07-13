"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { formatKES } from "@/lib/utils";

const DELIVERY_FEE = 200;
const FREE_DELIVERY_THRESHOLD = 5000;

export default function CartDrawer() {
  const { lines, isOpen, closeCart, updateQuantity, removeFromCart, subtotal } = useCart();
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  const whatsappHref = `https://wa.me/254114481515?text=${encodeURIComponent(
    [
      "Hello Glamify! I’d like to place this order:",
      ...lines.map((line) => `• ${line.product.name} x${line.quantity}${line.swatch ? ` (${line.swatch})` : ""}`),
      "",
      `Subtotal: ${subtotal}`,
      `Delivery: ${delivery === 0 ? "Free" : delivery}`,
      `Total: ${total}`,
      "",
      "Payment: I will pay via M-Pesa. Please confirm the payment instructions.",
    ].join("\n")
  )}`;

  return (
    <>
      <div
        onClick={closeCart}
        className={`fixed inset-0 z-50 bg-ink/50 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isOpen}
      />

      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-paper shadow-panel transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Shopping bag"
      >
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-5">
          <h2 className="font-display text-xl text-ink">Your Bag</h2>
          <button onClick={closeCart} aria-label="Close bag" className="text-2xl leading-none text-stone-400 hover:text-ink">
            ×
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-sm text-stone-500">Your bag is empty. Time to treat yourself.</p>
            <Link
              href="/category/all"
              onClick={closeCart}
              className="btn-outline"
            >
              Shop Products
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6">
              <ul className="divide-y divide-stone-200">
                {lines.map((line) => (
                  <li key={`${line.product.id}-${line.swatch ?? "default"}`} className="flex gap-4 py-5">
                    <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-cream">
                      <Image src={line.product.image} alt={line.product.name} fill className="object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] uppercase tracking-wide text-stone-400">
                            {line.product.brand}
                          </p>
                          <p className="text-sm font-medium text-ink">{line.product.name}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(line.product.id, line.swatch)}
                          aria-label="Remove item"
                          className="shrink-0 text-stone-400 hover:text-glam-500"
                        >
                          ×
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center border border-stone-300">
                          <button
                            className="h-7 w-7 text-sm text-stone-600 hover:text-ink"
                            onClick={() => updateQuantity(line.product.id, line.quantity - 1, line.swatch)}
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span className="w-7 text-center text-sm">{line.quantity}</span>
                          <button
                            className="h-7 w-7 text-sm text-stone-600 hover:text-ink"
                            onClick={() => updateQuantity(line.product.id, line.quantity + 1, line.swatch)}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <p className="text-sm font-semibold text-ink">
                          {formatKES(line.product.price * line.quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-stone-200 px-6 py-6">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-stone-500">
                  <span>Subtotal</span>
                  <span>{formatKES(subtotal)}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Delivery</span>
                  <span>{delivery === 0 ? "Free" : formatKES(delivery)}</span>
                </div>
                <div className="flex justify-between border-t border-stone-200 pt-2.5 text-base font-semibold text-ink">
                  <span>Total</span>
                  <span>{formatKES(total)}</span>
                </div>
              </div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeCart}
                className="mt-4 flex w-full items-center justify-center bg-green-600 px-4 py-3 text-center text-sm font-semibold uppercase tracking-widest2 text-paper transition hover:bg-green-700"
              >
                Order on WhatsApp
              </a>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="btn-primary mt-3 w-full"
              >
                Proceed to Checkout
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
