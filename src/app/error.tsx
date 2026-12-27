"use client";

import Link from "next/link";
import { TriangleAlert } from "lucide-react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-ink-950 px-4 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-2xl bg-red-500/10 text-red-400">
        <TriangleAlert size={30} />
      </div>
      <h1 className="heading-lg">Something went wrong</h1>
      <p className="max-w-md text-muted">
        {error?.message || "An unexpected error occurred. Please try again."}
      </p>
      <div className="flex gap-3">
        <button onClick={() => reset()} className="btn-primary">
          Try again
        </button>
        <Link href="/" className="btn-ghost">
          Go home
        </Link>
      </div>
    </div>
  );
}