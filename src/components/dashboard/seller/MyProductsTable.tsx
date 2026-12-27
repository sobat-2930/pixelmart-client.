"use client";

import { useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { Archive, Eye, Pencil, PackagePlus } from "lucide-react";
import Panel from "@/components/dashboard/Panel";
import StatusBadge from "@/components/dashboard/StatusBadge";
import ErrorState from "@/components/dashboard/ErrorState";
import Pager from "@/components/dashboard/Pager";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import Stars from "@/components/shared/Stars";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import ProductDetailsDialog from "./ProductDetailsDialog";
import { useAuthData } from "@/hooks/useAuthData";
import { authFetch } from "@/lib/auth-fetch";
import { money } from "@/lib/cart";
import { formatDate } from "@/lib/format";
import type { SellerProduct, SellerProductListResponse } from "@/types";

const PAGE_LIMIT = 8;

export default function MyProductsTable({ page, onPage }: { page: number; onPage: (page: number) => void }) {
  const { data, error, loading, refresh } = useAuthData<SellerProductListResponse>(
    `/api/seller/products?page=${page}&limit=${PAGE_LIMIT}`,
  );
  const [selected, setSelected] = useState<SellerProduct | null>(null);

  const handleArchive = async (product: SellerProduct) => {
    const result = await Swal.fire({
      title: "Archive this product?",
      text: "It will no longer be visible in the marketplace. Existing buyers keep their downloads.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Archive",
      background: "#12121f",
      color: "#ececf5",
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#25253b",
    });
    if (!result.isConfirmed) return;

    try {
      await authFetch(`/api/seller/products/${product._id}`, { method: "DELETE" });
      toast.success("Product archived");
      refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not archive product");
    }
  };

  if (loading) return <TableSkeleton />;
  if (error || !data) return <ErrorState message={error} onRetry={refresh} />;

  if (data.products.length === 0) {
    return (
      <div className="space-y-4">
        <EmptyState title="No products yet" message="Add your first product and submit it for approval." />
        <div className="text-center">
          <Link href="/dashboard/seller/products/add" className="btn-primary">
            <PackagePlus size={16} /> Add Product
          </Link>
        </div>
      </div>
    );
  }

  return (
    <Panel
      title="My products"
      action={
        <Link href="/dashboard/seller/products/add" className="btn-primary !px-4 !py-2 text-xs">
          <PackagePlus size={14} /> Add Product
        </Link>
      }
    >
      <Table>
        <TableHeader>
          <TableRow className="border-line hover:bg-transparent">
            <TableHead className="text-soft">Product</TableHead>
            <TableHead className="text-soft">Category</TableHead>
            <TableHead className="text-soft">Price</TableHead>
            <TableHead className="text-soft">Sales</TableHead>
            <TableHead className="text-soft">Rating</TableHead>
            <TableHead className="text-soft">Status</TableHead>
            <TableHead className="text-soft">Created</TableHead>
            <TableHead className="text-right text-soft">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.products.map((p) => (
            <TableRow key={p._id} className="border-line">
              <TableCell>
                <div className="flex min-w-[200px] items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.thumbnail} alt={p.name} className="h-10 w-14 shrink-0 rounded-lg object-cover" />
                  <span className="line-clamp-1 font-medium text-white">{p.name}</span>
                </div>
              </TableCell>
              <TableCell className="text-soft">{p.category}</TableCell>
              <TableCell className="font-semibold text-white">
                {money(p.discountPrice && p.discountPrice < p.price ? p.discountPrice : p.price)}
              </TableCell>
              <TableCell className="text-soft">{p.totalSales}</TableCell>
              <TableCell>
                <div className="flex items-center gap-1.5">
                  <Stars rating={p.rating} size={12} />
                  <span className="text-xs text-soft">{Number(p.rating).toFixed(1)}</span>
                </div>
              </TableCell>
              <TableCell>
                <StatusBadge status={p.status} />
                {p.status === "rejected" && p.rejectionReason && (
                  <p className="mt-1 max-w-[180px] truncate text-xs text-red-300" title={p.rejectionReason}>
                    {p.rejectionReason}
                  </p>
                )}
              </TableCell>
              <TableCell className="whitespace-nowrap text-soft">{formatDate(p.createdAt)}</TableCell>
              <TableCell>
                <div className="flex justify-end gap-2">
                  <button onClick={() => setSelected(p)} aria-label="View details" className="btn-ghost !px-2.5 !py-1.5">
                    <Eye size={14} />
                  </button>
                  {p.status !== "archived" && (
                    <>
                      <Link
                        href={`/dashboard/seller/products/${p._id}/edit`}
                        aria-label="Edit product"
                        className="btn-ghost !px-2.5 !py-1.5"
                      >
                        <Pencil size={14} />
                      </Link>
                      <button
                        onClick={() => handleArchive(p)}
                        aria-label="Archive product"
                        className="btn-ghost !px-2.5 !py-1.5 !text-red-400"
                      >
                        <Archive size={14} />
                      </button>
                    </>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Pager page={data.page} totalPages={data.totalPages} total={data.total} onPage={onPage} />

      {selected && <ProductDetailsDialog product={selected} onClose={() => setSelected(null)} />}
    </Panel>
  );
}