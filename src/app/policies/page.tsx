import Link from "next/link";

const policies = [
  {
    slug: "delivery-refund",
    title: "Delivery & Refund Policy",
    description: "Shipping, returns and replacement details for every order.",
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    description: "How we handle your data and protect your personal information.",
  },
  {
    slug: "terms-of-service",
    title: "Terms of Service",
    description: "Order, payment and product availability terms for Glamify.",
  },
];

export default function PoliciesPage() {
  return (
    <main className="container-glamify py-16 lg:py-24">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest2 text-glam-500">
          Support & policies
        </p>
        <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl">
          Everything you need to know before you order
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-stone-600">
          Browse our delivery, privacy and terms information in one place, or head
          straight to the page that matters most.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {policies.map((policy) => (
            <Link
              key={policy.slug}
              href={`/policies/${policy.slug}`}
              className="group rounded-2xl border border-stone-200 bg-paper p-6 transition hover:-translate-y-0.5 hover:border-glam-300 hover:shadow-sm"
            >
              <h2 className="text-lg font-semibold text-ink">{policy.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {policy.description}
              </p>
              <span className="mt-4 inline-flex text-sm font-semibold text-glam-500 transition group-hover:translate-x-1">
                Read more →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
