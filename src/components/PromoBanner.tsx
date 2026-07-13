import Image from "next/image";

export default function PromoBanner() {
  return (
    <section className="bg-cream">
      <div className="container-glamify grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">
        <div className="relative aspect-[4/5] overflow-hidden lg:order-2">
          <Image
            src="https://placehold.co/900x1125/0b0b0c/fbfaf8?text=Glamify+Rewards&font=montserrat"
            alt="Glamify Rewards members"
            fill
            className="object-cover"
          />
        </div>

        <div className="lg:order-1">
          <p className="text-xs font-semibold uppercase tracking-widest2 text-glam-500">
            Glamify Rewards
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">
            Earn points on every order — <span className="swipe-underline">redeem</span> for
            products you love.
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-stone-600">
            Every purchase earns Glow Points. Hit milestones to unlock free
            minis, early access to drops, and members-only pricing on
            bestsellers. Free to join, no strings attached.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm text-stone-600">
            <li className="flex gap-2.5">
              <span className="text-glam-500">—</span> 1 point for every KSh 100 spent
            </li>
            <li className="flex gap-2.5">
              <span className="text-glam-500">—</span> Free birthday gift, every year
            </li>
            <li className="flex gap-2.5">
              <span className="text-glam-500">—</span> Early access to new launches
            </li>
          </ul>
          <button className="btn-primary mt-8">Join Glamify Rewards</button>
        </div>
      </div>
    </section>
  );
}
