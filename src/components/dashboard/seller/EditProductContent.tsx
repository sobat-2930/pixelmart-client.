"use client";

import ErrorState from "@/components/dashboard/ErrorState";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import ProductForm from "./ProductForm";
import { useAuthData } from "@/hooks/useAuthData";
import type { SellerProduct } from "@/types";

export default function EditProductContent({ id }: { id: string }) {
  const { data, error, loading, refresh } = useAuthData<{ product: SellerProduct }>(
    `/api/seller/products/${id}`,
  );

  if (loading) return <TableSkeleton rows={8} />;
  if (error || !data) return <ErrorState message={error} onRetry={refresh} />;

  return <ProductForm mode="edit" product={data.product} />;
}