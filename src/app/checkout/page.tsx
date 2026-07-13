"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { formatKES } from "@/lib/utils";

const DELIVERY_FEE = 200;
const FREE_DELIVERY_THRESHOLD = 5000;

export default function CheckoutPage() {
  const { lines, subtotal } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [address, setAddress] = useState("");
  const [placed, setPlaced] = useState(false);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  const whatsappHref = useMemo(() => {
    const body = [
      "Hello Glamify! I’d like to place this order:",
      ...lines.map((line) => `• ${line.product.name} x${line.quantity}${line.swatch ? ` (${line.swatch})` : ""}`),
      "",
      `Customer: ${name || "N/A"}`,
      `Phone: ${phone || "N/A"}`,
      `Location: ${location || "N/A"}`,
      `Address: ${address || "N/A"}`,
      "",
      `Subtotal: ${formatKES(subtotal)}`,
      `Delivery: ${delivery === 0 ? "Free" : formatKES(delivery)}`,
      `Total: ${formatKES(total)}`,
      "",
      "Payment: I will pay via M-Pesa. Please confirm the payment instructions and delivery timing.",
    ].join("\n");

    return `https://wa.me/254114481515?text=${encodeURIComponent(body)}`;
  }, [address, delivery, lines, location, name, phone, subtotal, total]);

  if (lines.length === 0 && !placed) {
    return (
      <main className="container-glamify flex min-h-[50vh] flex-col items-center justify-center gap-4 py-20 text-center">
        <h1 className="font-display text-2xl text-ink">Your bag is empty</h1>
        <p className="text-sm text-stone-500">Add something beautiful before checking out.</p>
        <Link href="/category/all" className="btn-primary">Shop Products</Link>
      </main>
    );
  }

  if (placed) {
    return (
      <main className="container-glamify flex min-h-[50vh] flex-col items-center justify-center gap-4 py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-glam-500 text-2xl text-paper">✓</div>
        <h1 className="font-display text-2xl text-ink">Order placed!</h1>
        <p className="max-w-sm text-sm text-stone-500">
          An M-Pesa prompt has been sent to {phone || "your phone"}. We&apos;ll message you
          on WhatsApp with dispatch details.
        </p>
        <Link href="/" className="btn-outline">Back to Home</Link>
      </main>
    );
  }

  return (
    <main className="container-glamify grid gap-12 py-12 lg:grid-cols-[1.3fr,1fr] lg:py-16">
      <div>
        <h1 className="font-display text-3xl text-ink">Checkout</h1>

        <section className="mt-8">
          <h2 className="text-xs font-semibold uppercase tracking-widest2 text-stone-500">
            Delivery Details
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="border border-stone-300 px-4 py-3 text-sm focus:border-ink" />
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number" className="border border-stone-300 px-4 py-3 text-sm focus:border-ink" />
            <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="County / Town" className="border border-stone-300 px-4 py-3 text-sm focus:border-ink sm:col-span-2" />
            <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Delivery address" className="border border-stone-300 px-4 py-3 text-sm focus:border-ink sm:col-span-2" />
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-xs font-semibold uppercase tracking-widest2 text-stone-500">
            Payment Method
          </h2>
          <div className="mt-4 border border-glam-500 bg-glam-50/40 p-5">
            <p className="text-sm font-semibold text-ink">Pay via M-Pesa</p>
            <p className="mt-1 text-xs text-stone-500">
              Enter your M-Pesa number. We&apos;ll send an STK push to complete
              payment securely.
            </p>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="07XX XXX XXX"
              className="mt-4 w-full border border-stone-300 px-4 py-3 text-sm focus:border-ink sm:max-w-xs"
            />
          </div>
        </section>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setPlaced(true)}
          className="mt-10 inline-flex items-center justify-center bg-green-600 px-5 py-3 text-sm font-semibold uppercase tracking-widest2 text-paper transition hover:bg-green-700"
        >
          Place Order on WhatsApp
        </a>
        <p className="mt-3 text-sm text-stone-500">You&apos;ll be redirected to WhatsApp with your order summary and M-Pesa payment instructions.</p>
      </div>

      <aside className="border border-stone-200 p-6">
        <h2 className="font-display text-xl text-ink">Order Summary</h2>
        <ul className="mt-5 divide-y divide-stone-200">
          {lines.map((line) => (
            <li key={`${line.product.id}-${line.swatch ?? "default"}`} className="flex gap-4 py-4">
              <div className="relative h-16 w-14 shrink-0 overflow-hidden bg-cream">
                <Image src={line.product.image} alt={line.product.name} fill className="object-cover" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-ink">{line.product.name}</p>
                <p className="text-xs text-stone-400">Qty {line.quantity}</p>
              </div>
              <p className="text-sm font-medium text-ink">
                {formatKES(line.product.price * line.quantity)}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-4 space-y-2 border-t border-stone-200 pt-4 text-sm">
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
      </aside>
    </main>
  );
}
