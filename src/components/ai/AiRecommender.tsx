"use client";

import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { Loader2, RotateCcw, Send, Sparkles, TriangleAlert } from "lucide-react";
import ProductCard from "@/components/shared/ProductCard";
import { API_URL } from "@/lib/api";
import type { AiRecommendResponse } from "@/types";

const EXAMPLES = [
  "A dark dashboard UI kit for a SaaS app",
  "Beginner friendly e-book about web design",
  "React portfolio template under $30",
  "Clean pitch deck template for startups",
];

export default function AiRecommender() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AiRecommendResponse | null>(null);

  const run = async (text: string) => {
    const q = text.trim();
    if (q.length < 3) {
      toast.error("Describe what you are looking for (at least 3 characters)");
      return;
    }
    if (q.length > 300) {
      toast.error("Please keep your request under 300 characters");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(`${API_URL}/api/ai/recommend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q }),
      });
      const body = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          res.status === 429
            ? "Too many requests. Please wait a moment and try again."
            : ((body as { message?: string }).message ?? "The AI assistant is unavailable right now."),
        );
      }
      setResult(body as AiRecommendResponse);
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "Could not reach the server. Check your connection and try again."
          : err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    run(query);
  };

   const applyExample = (text: string) => {
    setQuery(text);
    run(text);
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="card mx-auto max-w-3xl p-3 shadow-[0_20px_60px_-25px_rgba(124,92,255,0.6)]"
      >
        <div className="flex items-center gap-2">
          <Sparkles size={20} className="ml-3 shrink-0 text-lime-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            maxLength={300}
            placeholder="Describe what you need, e.g. a minimal landing page template for a mobile app"
            aria-label="Describe the product you need"
            className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-white outline-none placeholder:text-soft"
          />
          <button type="submit" disabled={loading} className="btn-lime shrink-0">
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
            {loading ? "Thinking..." : "Recommend"}
          </button>
        </div>
      </form>

      <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-soft">
        <span>Try:</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            type="button"
            disabled={loading}
            onClick={() => applyExample(ex)}
            className="cursor-pointer rounded-full border border-line px-3 py-1.5 transition hover:border-lime-400 hover:text-lime-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {ex}
          </button>
        ))}
      </div>

      {loading && (
        <div role="status" aria-live="polite" className="card mx-auto flex max-w-xl flex-col items-center gap-4 px-6 py-12 text-center">
          <div className="relative h-14 w-14">
            <span className="absolute inset-0 animate-ping rounded-2xl bg-brand-500/30" />
            <span className="absolute inset-0 grid place-items-center rounded-2xl bg-brand-500 text-white">
              <Sparkles size={24} />
            </span>
          </div>
          <p className="font-display text-lg font-semibold text-white">Finding the best matches</p>
          <p className="text-sm text-soft">Our AI is looking through approved products for you.</p>
        </div>
      )}

      {error && !loading && (
        <div role="alert" className="card mx-auto flex max-w-xl flex-col items-center gap-3 px-6 py-12 text-center">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-red-500/10 text-red-400">
            <TriangleAlert size={26} />
          </div>
          <p className="font-display text-lg font-semibold text-white">Could not get recommendations</p>
          <p className="max-w-sm text-sm text-soft">{error}</p>
          <button onClick={() => run(query)} className="btn-primary mt-2">
            <RotateCcw size={16} /> Try again
          </button>
        </div>
      )}

      {result && !loading && (
        <section className="space-y-6">
          <div className="mx-auto max-w-3xl rounded-2xl border border-brand-500/30 bg-brand-500/10 p-5 text-sm leading-relaxed text-soft">
            <p className="mb-1 flex items-center gap-2 font-semibold text-white">
              <Sparkles size={16} className="text-lime-400" /> AI summary
            </p>
            {result.summary}
          </div>

          {result.recommendations.length === 0 ? (
            <p className="text-center text-sm text-soft">
              No matching products were found. Try describing your need in different words.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {result.recommendations.map(({ product, reason }) => (
                <div key={product._id} className="flex flex-col gap-3">
                  <div className="flex-1">
                    <ProductCard product={product} />
                  </div>
                  <p className="rounded-xl border border-line bg-ink-900/70 p-3 text-xs leading-relaxed text-soft">
                    <span className="font-semibold text-lime-400">Why this fits: </span>
                    {reason}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}