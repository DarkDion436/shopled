import Link from "next/link";
import Image from "next/image";

const tiles = [
  { slug: "skincare", label: "Skincare", bg: "f3f1ec", fg: "0b0b0c" },
  { slug: "makeup", label: "Makeup", bg: "0b0b0c", fg: "fbfaf8" },
  { slug: "haircare", label: "Haircare", bg: "dcd9d2", fg: "0b0b0c" },
  { slug: "fragrance", label: "Fragrance", bg: "c8102e", fg: "fbfaf8" },
];

export default function CategoryShowcase() {
  return (
    <section className="container-glamify py-16 lg:py-24">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest2 text-glam-500">
            Shop by Category
          </p>
          <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
            Find your routine
          </h2>
        </div>
        <Link
          href="/category/all"
          className="swipe-underline hidden text-[13px] font-semibold uppercase tracking-widest2 text-stone-600 hover:text-ink sm:inline-block"
        >
          View all
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {tiles.map((t) => (
          <Link
            key={t.slug}
            href={`/category/${t.slug}`}
            className="group relative aspect-[3/4] overflow-hidden"
          >
            <Image
              src={`https://placehold.co/500x650/${t.bg}/${t.fg}?text=${encodeURIComponent(
                t.label
              )}&font=montserrat`}
              alt={t.label}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 font-display text-lg text-paper sm:text-xl">
              {t.label}
            </span>
            <span className="absolute bottom-4 right-4 h-8 w-8 -translate-x-2 rounded-full border border-paper/70 text-paper opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 flex items-center justify-center text-sm">
              →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
