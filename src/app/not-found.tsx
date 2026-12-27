import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center gap-4 overflow-hidden bg-ink-950 px-4 text-center">
      <div className="grid-bg absolute inset-0" />
      <p className="relative font-display text-8xl font-bold text-brand-500 sm:text-9xl">404</p>
      <h1 className="heading-lg relative">Page not found</h1>
      <p className="relative max-w-md text-muted">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link href="/" className="btn-lime relative mt-2">
        Back to PixelMart
      </Link>
    </div>
  );
}