"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ink text-stone-300">
      <div className="container-glamify grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
        <div className="sm:col-span-2 lg:col-span-2">
          <span className="font-display text-2xl text-paper">
            GLAM<span className="text-glam-500">IFY</span>
          </span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-400">
            Curated skincare, makeup and fragrance for the modern woman. Shop
            online and pay via M-Pesa — we deliver nationwide.
          </p>
          <form className="mt-6 flex max-w-sm border border-stone-600" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              required
              placeholder="Your email address"
              className="w-full bg-transparent px-4 py-3 text-sm text-paper placeholder:text-stone-500 focus:outline-none"
            />
            <button className="shrink-0 bg-glam-500 px-4 text-xs font-semibold uppercase tracking-widest2 text-paper hover:bg-glam-600">
              Join
            </button>
          </form>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest2 text-paper">Shop</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/category/all" className="hover:text-glam-400">All Products</Link></li>
            <li><Link href="/category/skincare" className="hover:text-glam-400">Skincare</Link></li>
            <li><Link href="/category/makeup" className="hover:text-glam-400">Makeup</Link></li>
            <li><Link href="/category/haircare" className="hover:text-glam-400">Haircare</Link></li>
            <li><Link href="/category/fragrance" className="hover:text-glam-400">Fragrance</Link></li>
            <li><Link href="/category/sale" className="hover:text-glam-400">Sale</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest2 text-paper">Help</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/how-to-order" className="hover:text-glam-400">How to Order</Link></li>
            <li><Link href="/policies" className="hover:text-glam-400">Policies Overview</Link></li>
            <li><Link href="/policies/delivery-refund" className="hover:text-glam-400">Delivery &amp; Refund Policy</Link></li>
            <li><Link href="/policies/privacy-policy" className="hover:text-glam-400">Privacy Policy</Link></li>
            <li><Link href="/policies/terms-of-service" className="hover:text-glam-400">Terms of Service</Link></li>
            <li><Link href="/contact" className="hover:text-glam-400">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest2 text-paper">Connect</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-glam-400">Instagram</a></li>
            <li><a href="https://wa.me/254114481515" target="_blank" rel="noopener noreferrer" className="hover:text-glam-400">WhatsApp</a></li>
            <li><a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="hover:text-glam-400">TikTok</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-700">
        <div className="container-glamify flex flex-col items-center justify-between gap-3 py-6 text-xs text-stone-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Glamify. Nairobi, Kenya.</p>
          <div className="flex gap-5">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>M-Pesa</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
