"use client";

import Link from "next/link";
import ErrorState from "@/components/dashboard/ErrorState";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import ProductCard from "@/components/shared/ProductCard";
import { useAuthData } from "@/hooks/useAuthData";
import { useWishlist } from "@/context/WishlistContext";
import type { WishlistResponse } from "@/types";

export default function BuyerWishlistContent() {
  const { data, error, loading, refresh } = useAuthData<WishlistResponse>("/api/wishlist");
  const { has, ready } = useWishlist();

  if (loading) return <TableSkeleton rows={4} />;
  if (error || !data) return <ErrorState message={error} onRetry={refresh} />;

  const products = ready ? data.products.filter((p) => has(p._id)) : data.products;

  if (products.length === 0) {
    return (
      <div className="space-y-4">
        <EmptyState
          title="Your wishlist is empty"
          message="Tap the heart on any product to save it here for later."
        />
        <div className="text-center">
          <Link href="/explore" className="btn-primary">Explore Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <p className="text-sm text-soft">
        <span className="font-semibold text-white">{products.length}</span> saved{" "}
        {products.length === 1 ? "product" : "products"}
      </p>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
}