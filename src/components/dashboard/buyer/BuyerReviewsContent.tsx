"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { Pencil, PenLine, Trash2 } from "lucide-react";
import Panel from "@/components/dashboard/Panel";
import ErrorState from "@/components/dashboard/ErrorState";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import Stars from "@/components/shared/Stars";
import ReviewDialog, { type ReviewTarget } from "./ReviewDialog";
import { useAuthData } from "@/hooks/useAuthData";
import { authFetch } from "@/lib/auth-fetch";
import { formatDate } from "@/lib/format";
import type { MyReview, ReviewableProduct } from "@/types";

interface ReviewsResponse {
  reviews: MyReview[];
  reviewable: ReviewableProduct[];
}

export default function BuyerReviewsContent() {
  const { data, error, loading, refresh } = useAuthData<ReviewsResponse>("/api/buyer/reviews");
  const [target, setTarget] = useState<ReviewTarget | null>(null);

  const handleDelete = async (review: MyReview) => {
    const result = await Swal.fire({
      title: "Delete this review?",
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
      await authFetch(`/api/reviews/${review._id}`, { method: "DELETE" });
      toast.success("Review deleted");
      refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not delete review");
    }
  };

  if (loading) return <TableSkeleton />;
  if (error || !data) return <ErrorState message={error} onRetry={refresh} />;

  return (
    <div className="space-y-6">
      <Panel title="Waiting for your review">
        {data.reviewable.length ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {data.reviewable.map((p) => (
              <div key={p.productId} className="flex items-center gap-4 rounded-xl border border-line bg-ink-900/60 p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.thumbnail} alt={p.name} className="h-14 w-20 shrink-0 rounded-lg object-cover" />
                <p className="min-w-0 flex-1 truncate text-sm font-semibold text-white">{p.name}</p>
                <button
                  onClick={() => setTarget({ productId: p.productId, productName: p.name })}
                  className="btn-primary !px-3.5 !py-2 text-xs"
                >
                  <PenLine size={14} /> Review
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-soft">
            You have reviewed every product you purchased. Only successfully purchased products can be reviewed.
          </p>
        )}
      </Panel>

      <Panel title={`My reviews (${data.reviews.length})`}>
        {data.reviews.length ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {data.reviews.map((r) => (
              <article key={r._id} className="flex flex-col gap-3 rounded-xl border border-line bg-ink-900/60 p-4">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.productThumbnail} alt={r.productName} className="h-12 w-16 shrink-0 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">{r.productName}</p>
                    <p className="text-xs text-soft">{formatDate(r.createdAt)}</p>
                  </div>
                  <Stars rating={r.rating} />
                </div>
                <p className="flex-1 text-sm leading-relaxed text-soft">{r.comment}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      setTarget({
                        productId: r.productId,
                        productName: r.productName,
                        review: { _id: r._id, rating: r.rating, comment: r.comment },
                      })
                    }
                    className="btn-ghost !px-3 !py-1.5 text-xs"
                  >
                    <Pencil size={14} /> Edit
                  </button>
                  <button onClick={() => handleDelete(r)} className="btn-ghost !px-3 !py-1.5 text-xs !text-red-400">
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState title="No reviews yet" message="Your reviews will appear here after you submit them." />
        )}
      </Panel>

      {target && (
        <ReviewDialog
          key={`${target.productId}-${target.review?._id ?? "new"}`}
          target={target}
          onClose={() => setTarget(null)}
          onSaved={refresh}
        />
      )}
    </div>
  );
}