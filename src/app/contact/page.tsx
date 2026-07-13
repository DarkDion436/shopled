"use client";

export default function ContactPage() {
  return (
    <main className="container-glamify max-w-xl py-16 lg:py-20">
      <h1 className="font-display text-3xl text-ink sm:text-4xl">Contact Us</h1>
      <p className="mt-4 text-[15px] leading-relaxed text-stone-600">
        Have a question about an order, a product, or a return? Reach us on
        WhatsApp for the fastest response, or send a message below.
      </p>

      <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
        <input placeholder="Full name" className="w-full border border-stone-300 px-4 py-3 text-sm focus:border-ink" />
        <input placeholder="Email address" type="email" className="w-full border border-stone-300 px-4 py-3 text-sm focus:border-ink" />
        <textarea placeholder="Your message" rows={5} className="w-full border border-stone-300 px-4 py-3 text-sm focus:border-ink" />
        <button className="btn-primary">Send Message</button>
      </form>

      <div className="mt-10 border-t border-stone-200 pt-6 text-sm text-stone-500">
        <p>WhatsApp: +254 114 481515</p>
        <p className="mt-1">Nairobi, Kenya</p>
      </div>
    </main>
  );
}
