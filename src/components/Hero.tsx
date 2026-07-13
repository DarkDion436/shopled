import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="container-glamify grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
        <div className="relative order-2 lg:order-1">
          <p className="mb-5 text-xs font-semibold uppercase tracking-widest2 text-glam-400">
            New Season Edit
          </p>
          <h1 className="font-display text-[13vw] leading-[0.95] text-paper sm:text-6xl lg:text-[4.6rem]">
            Beauty,
            <br />
            <span className="swipe-underline is-active text-paper">boldly</span> worn.
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-stone-300">
            Curated skincare, makeup and fragrance for the modern woman.
            Shop online, pay via M-Pesa, and we deliver nationwide — no
            compromise on quality, ever.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/category/all" className="btn-primary bg-glam-500 hover:bg-paper hover:text-ink">
              Shop All Products
            </Link>
            <Link href="/category/sale" className="btn-outline border-stone-500 text-paper hover:border-glam-400 hover:text-glam-400">
              View Sale
            </Link>
          </div>
        </div>

        <div className="order-1 grid grid-cols-2 gap-4 lg:order-2">
          <div className="col-span-2 aspect-[16/10] overflow-hidden bg-stone-800">
            <Image
              src="https://placehold.co/1200x750/c8102e/fbfaf8?text=Glamify+Edit&font=montserrat"
              alt="Glamify seasonal beauty edit"
              width={1200}
              height={750}
              className="h-full w-full object-cover"
              priority
            />
          </div>
          <div className="aspect-square overflow-hidden bg-stone-800">
            <Image
              src="https://placehold.co/600x600/fbfaf8/0b0b0c?text=Skincare&font=montserrat"
              alt="Skincare products"
              width={600}
              height={600}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="aspect-square overflow-hidden bg-stone-800">
            <Image
              src="https://placehold.co/600x600/0b0b0c/fbfaf8?text=Makeup&font=montserrat"
              alt="Makeup products"
              width={600}
              height={600}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
