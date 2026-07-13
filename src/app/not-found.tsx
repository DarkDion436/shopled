import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-glamify flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <p className="font-display text-6xl text-glam-500">404</p>
      <h1 className="font-display text-2xl text-ink">Page not found</h1>
      <p className="max-w-sm text-sm text-stone-500">
        The page you&apos;re looking for doesn&apos;t exist, or may have moved.
      </p>
      <Link href="/" className="btn-primary">Back to Home</Link>
    </main>
  );
}
