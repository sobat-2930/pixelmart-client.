"use client";

import { useState } from "react";
import Panel from "@/components/dashboard/Panel";
import ErrorState from "@/components/dashboard/ErrorState";
import Pager from "@/components/dashboard/Pager";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import Stars from "@/components/shared/Stars";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuthData } from "@/hooks/useAuthData";
import { formatDate } from "@/lib/format";
import type { SellerProductListResponse, SellerReviewsResponse } from "@/types";

interface Filters {
  productId: string;
  rating: string;
  page: number;
}

function ReviewList({ filters, onPage }: { filters: Filters; onPage: (page: number) => void }) {
  const qs = new URLSearchParams({ page: String(filters.page), limit: "8" });
  if (filters.productId !== "all") qs.set("productId", filters.productId);
  if (filters.rating !== "all") qs.set("rating", filters.rating);

  const { data, error, loading, refresh } = useAuthData<SellerReviewsResponse>(
    `/api/seller/reviews?${qs.toString()}`,
  );

  if (loading) return <TableSkeleton rows={4} />;
  if (error || !data) return <ErrorState message={error} onRetry={refresh} />;
  if (data.reviews.length === 0) {
    return <EmptyState title="No reviews found" message="Try changing the product or rating filter." />;
  }

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-2">
        {data.reviews.map((r) => (
          <article key={r._id} className="flex flex-col gap-3 rounded-xl border border-line bg-ink-900/60 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{r.productName}</p>
                <p className="text-xs text-soft">
                  by {r.reviewerName} &middot; {formatDate(r.createdAt)}
                </p>
              </div>
              <Stars rating={r.rating} />
            </div>
            <p className="text-sm leading-relaxed text-soft">{r.comment}</p>
          </article>
        ))}
      </div>
      <Pager page={data.page} totalPages={data.totalPages} total={data.total} onPage={onPage} />
    </>
  );
}

export default function SellerReviewsContent() {
  const [filters, setFilters] = useState<Filters>({ productId: "all", rating: "all", page: 1 });
  const { data: productData } = useAuthData<SellerProductListResponse>("/api/seller/products?limit=100");
  const products = productData?.products ?? [];

  const update = (patch: Partial<Filters>) => setFilters((prev) => ({ ...prev, page: 1, ...patch }));

  return (
    <Panel
      title="Customer reviews on your products"
      action={
        <div className="flex flex-wrap gap-3">
          <Select value={filters.productId} onValueChange={(v) => update({ productId: v })}>
            <SelectTrigger className="h-10 w-[200px] border-line bg-ink-900" aria-label="Filter by product">
              <SelectValue placeholder="All products" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All products</SelectItem>
              {products.map((p) => (
                <SelectItem key={p._id} value={p._id}>{p.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filters.rating} onValueChange={(v) => update({ rating: v })}>
            <SelectTrigger className="h-10 w-[150px] border-line bg-ink-900" aria-label="Filter by rating">
              <SelectValue placeholder="All ratings" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All ratings</SelectItem>
              {[5, 4, 3, 2, 1].map((n) => (
                <SelectItem key={n} value={String(n)}>{n} stars</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      }
    >
      <ReviewList
        key={`${filters.productId}-${filters.rating}-${filters.page}`}
        filters={filters}
        onPage={(page) => setFilters((prev) => ({ ...prev, page }))}
      />
    </Panel>
  );
}