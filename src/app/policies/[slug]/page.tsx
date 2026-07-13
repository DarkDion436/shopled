import { notFound } from "next/navigation";

const policies: Record<string, { title: string; body: string[] }> = {
  "delivery-refund": {
    title: "Delivery & Refund Policy",
    body: [
      "We deliver nationwide across Kenya within 1–3 business days for Nairobi, and 2–5 business days for other counties.",
      "Delivery is free on orders over KSh 5,000; all other orders attract a flat KSh 200 delivery fee.",
      "If an item arrives damaged or incorrect, contact us within 7 days of delivery for a free replacement or full refund.",
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    body: [
      "We collect only the information needed to process your order: name, phone number, delivery address and payment details.",
      "Your data is never sold to third parties. Payment information is processed securely and is not stored on our servers.",
      "You may request a copy of your data, or ask us to delete it, at any time by contacting our support team.",
    ],
  },
  "terms-of-service": {
    title: "Terms of Service",
    body: [
      "By placing an order with Glamify, you agree to provide accurate delivery and contact information.",
      "Prices are listed in Kenyan Shillings (KSh) and are subject to change without prior notice.",
      "All products are subject to availability. In rare cases of stock-outs, we will offer a full refund or suitable alternative.",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(policies).map((slug) => ({ slug }));
}

export default function PolicyPage({ params }: { params: { slug: string } }) {
  const policy = policies[params.slug];
  if (!policy) notFound();

  return (
    <main className="container-glamify max-w-2xl py-16 lg:py-20">
      <h1 className="font-display text-3xl text-ink sm:text-4xl">{policy.title}</h1>
      <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-stone-600">
        {policy.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </main>
  );
}
