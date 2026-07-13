const steps = [
  {
    title: "Browse & choose",
    body: "Explore Skincare, Makeup, Haircare, Fragrance and Tools. Tap Quick Add or open a product to pick a shade.",
  },
  {
    title: "Review your bag",
    body: "Check quantities and shades in your bag. Orders over KSh 5,000 ship free — everything else is a flat KSh 200.",
  },
  {
    title: "Pay via M-Pesa",
    body: "At checkout, enter your M-Pesa number. You'll receive an STK push — enter your PIN to confirm payment.",
  },
  {
    title: "Track delivery",
    body: "We'll message you on WhatsApp once your order is dispatched, with an estimated delivery window.",
  },
];

export default function HowToOrderPage() {
  return (
    <main className="container-glamify max-w-2xl py-16 lg:py-20">
      <h1 className="font-display text-3xl text-ink sm:text-4xl">How to Order</h1>
      <ol className="mt-10 space-y-8">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-5">
            <span className="font-display text-2xl text-glam-500">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h2 className="text-lg font-semibold text-ink">{s.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
