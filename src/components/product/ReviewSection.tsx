"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { Star } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import Stars from "@/components/shared/Stars";
import EmptyState from "@/components/shared/EmptyState";
import { authClient } from "@/lib/auth-client";
import { authFetch } from "@/lib/auth-fetch";
import { API_URL } from "@/lib/api";
import type { ProductReview, ReviewEligibility, Role } from "@/types";

interface ReviewSectionProps {
  productId: string;
  initialReviews: ProductReview[];
  rating: number;
  reviewCount: number;
}

export default function ReviewSection({
  productId,
  initialReviews,
  rating,
  reviewCount,
}: ReviewSectionProps) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const userId = session?.user?.id;
  const role = (session?.user?.role as Role | undefined) ?? "buyer";
  const isBuyer = Boolean(userId) && role === "buyer";

  const [reviews, setReviews] = useState<ProductReview[]>(initialReviews);
  const [loadedEligibility, setLoadedEligibility] = useState<ReviewEligibility | null>(null);
  const [stars, setStars] = useState(5);
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);

  const eligibility = isBuyer ? loadedEligibility : null;

  const fetchEligibility = useCallback(async (): Promise<ReviewEligibility | null> => {
    try {
      return await authFetch<ReviewEligibility>(`/api/reviews/eligibility/${productId}`);
    } catch {
      return null;
    }
  }, [productId]);

  const applyEligibility = useCallback((data: ReviewEligibility | null) => {
    setLoadedEligibility(data);
    setStars(data?.myReview?.rating ?? 5);
    setComment(data?.myReview?.comment ?? "");
  }, []);

  useEffect(() => {
    if (!isBuyer) return;
    let cancelled = false;
    fetchEligibility().then((data) => {
      if (!cancelled) applyEligibility(data);
    });
    return () => {
      cancelled = true;
    };
  }, [isBuyer, fetchEligibility, applyEligibility]);

  const refreshReviews = async () => {
    try {
      const res = await fetch(`${API_URL}/api/products/${productId}/reviews`, { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { reviews: ProductReview[] };
      setReviews(data.reviews);
    } catch {
      // keep the current list if the refresh fails
    }
  };

  const afterChange = async () => {
    const [, data] = await Promise.all([refreshReviews(), fetchEligibility()]);
    applyEligibility(data);
    router.refresh();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (comment.trim().length < 10) {
      toast.error("Please write at least 10 characters");
      return;
    }
    setSaving(true);
    try {
      if (eligibility?.myReview) {
        await authFetch(`/api/reviews/${eligibility.myReview._id}`, {
          method: "PATCH",
          body: JSON.stringify({ rating: stars, comment: comment.trim() }),
        });
        toast.success("Review updated");
      } else {
        await authFetch("/api/reviews", {
          method: "POST",
          body: JSON.stringify({ productId, rating: stars, comment: comment.trim() }),
        });
        toast.success("Review submitted");
      }
      await afterChange();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save review");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!eligibility?.myReview) return;
    const result = await Swal.fire({
      title: "Delete your review?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      background: "#12121f",
      color: "#ececf5",
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#25253b",
    });
    if (!result.isConfirmed) return;

    try {
      await authFetch(`/api/reviews/${eligibility.myReview._id}`, { method: "DELETE" });
      toast.success("Review deleted");
      await afterChange();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not delete review");
    }
  };

  return (
    <section className="mt-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="heading-lg !text-2xl sm:!text-3xl">Customer Reviews</h2>
          <p className="mt-2 text-sm text-soft">Only verified purchasers can leave a review.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-display text-4xl font-bold text-white">{Number(rating).toFixed(1)}</span>
          <div>
            <Stars rating={rating} size={16} />
            <p className="mt-1 text-xs text-soft">{reviewCount} reviews</p>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          {reviews.length ? (
            reviews.map((r) => (
              <article key={r._id} className="card p-5">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      r.reviewerImage ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(r.reviewerName)}&background=7c5cff&color=fff`
                    }
                    alt={r.reviewerName}
                    className="h-10 w-10 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display font-semibold text-white">{r.reviewerName}</p>
                    <p className="text-xs text-soft">
                      {new Date(r.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <Stars rating={r.rating} />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-soft">{r.comment}</p>
              </article>
            ))
          ) : (
            <EmptyState title="No reviews yet" message="Be the first verified buyer to share feedback." />
          )}
        </div>

        <aside className="card h-fit p-6">
          {!session?.user ? (
            <div className="space-y-3 text-center">
              <p className="text-sm text-soft">Login to review products you have purchased.</p>
              <Link href={`/login?redirect=/products/${productId}`} className="btn-primary w-full">
                Login
              </Link>
            </div>
          ) : role !== "buyer" ? (
            <p className="text-sm text-soft">Only buyer accounts can review products.</p>
          ) : eligibility?.eligible ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-display text-lg font-semibold text-white">
                {eligibility.myReview ? "Update your review" : "Write a review"}
              </h3>
              <div className="flex gap-1" role="radiogroup" aria-label="Rating">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setStars(n)}
                    aria-label={`${n} stars`}
                    className="cursor-pointer"
                  >
                    <Star
                      size={26}
                      className={n <= stars ? "fill-lime-400 text-lime-400" : "text-ink-600"}
                    />
                  </button>
                ))}
              </div>
              <Textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience with this product"
                rows={5}
                className="border-line bg-ink-900"
              />
              <div className="flex gap-2">
                <button type="submit" disabled={saving} className="btn-primary flex-1">
                  {saving ? "Saving..." : eligibility.myReview ? "Update" : "Submit"}
                </button>
                {eligibility.myReview && (
                  <button type="button" onClick={handleDelete} className="btn-ghost !text-red-400">
                    Delete
                  </button>
                )}
              </div>
            </form>
          ) : (
            <p className="text-sm text-soft">
              {eligibility?.reason ?? "Purchase this product to leave a review."}
            </p>
          )}
        </aside>
      </div>
    </section>
  );
}