"use client";

export default function AccountPage() {
  return (
    <main className="container-glamify flex justify-center py-16 lg:py-24">
      <div className="w-full max-w-sm">
        <h1 className="font-display text-3xl text-ink">Sign In</h1>
        <p className="mt-2 text-sm text-stone-500">
          Sign in to track orders and manage your Glamify Rewards.
        </p>
        <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
          <input placeholder="Email address" type="email" className="w-full border border-stone-300 px-4 py-3 text-sm focus:border-ink" />
          <input placeholder="Password" type="password" className="w-full border border-stone-300 px-4 py-3 text-sm focus:border-ink" />
          <button className="btn-primary w-full">Sign In</button>
        </form>
        <p className="mt-5 text-center text-xs text-stone-500">
          New to Glamify? <span className="cursor-pointer text-glam-500 hover:underline">Create an account</span>
        </p>
      </div>
    </main>
  );
}
