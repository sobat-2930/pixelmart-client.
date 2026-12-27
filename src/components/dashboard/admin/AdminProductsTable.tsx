"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Archive, Check, Eye, Trash2, X } from "lucide-react";
import Panel from "@/components/dashboard/Panel";
import StatusBadge from "@/components/dashboard/StatusBadge";
import ErrorState from "@/components/dashboard/ErrorState";
import Pager from "@/components/dashboard/Pager";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import AdminProductDialog from "./AdminProductDialog";
import ReasonDialog from "./ReasonDialog";
import { useAuthData } from "@/hooks/useAuthData";
import { authFetch } from "@/lib/auth-fetch";
import { money } from "@/lib/cart";
import { formatDate } from "@/lib/format";
import { confirmDialog } from "@/lib/swal";
import type { AdminProduct, AdminProductListResponse } from "@/types";

interface AdminProductsTableProps {
  query: string;
  onPage: (page: number) => void;
}

export default function AdminProductsTable({ query, onPage }: AdminProductsTableProps) {
  const { data, error, loading, refresh } = useAuthData<AdminProductListResponse>(
    `/api/admin/products?${query}`,
  );
  const [viewing, setViewing] = useState<AdminProduct | null>(null);
  const [rejecting, setRejecting] = useState<AdminProduct | null>(null);

  const setStatus = async (product: AdminProduct, status: "approved" | "archived") => {
    const approving = status === "approved";
    const ok = await confirmDialog({
      title: approving ? "Approve this product?" : "Archive this product?",
      text: approving
        ? "It will become visible in the marketplace."
        : "It will be removed from the marketplace. Existing buyers keep their downloads.",
      confirmText: approving ? "Approve" : "Archive",
      danger: !approving,
    });
    if (!ok) return;

    try {
      await authFetch(`/api/admin/products/${product._id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      toast.success(approving ? "Product approved" : "Product archived");
      refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update product");
    }
  };

  const remove = async (product: AdminProduct) => {
    const ok = await confirmDialog({
      title: "Delete this product?",
      text: "This permanently deletes the product. This action cannot be undone.",
      confirmText: "Delete",
      danger: true,
    });
    if (!ok) return;

    try {
      await authFetch(`/api/admin/products/${product._id}`, { method: "DELETE" });
      toast.success("Product deleted");
      refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not delete product");
    }
  };

  if (loading) return <TableSkeleton />;
  if (error || !data) return <ErrorState message={error} onRetry={refresh} />;
  if (data.products.length === 0) {
    return <EmptyState title="No products found" message="Try changing the search or status filter." />;
  }

  return (
    <Panel title="All products">
      <Table>
        <TableHeader>
          <TableRow className="border-line hover:bg-transparent">
            <TableHead className="text-soft">Product</TableHead>
            <TableHead className="text-soft">Seller</TableHead>
            <TableHead className="text-soft">Category</TableHead>
            <TableHead className="text-soft">Price</TableHead>
            <TableHead className="text-soft">Status</TableHead>
            <TableHead className="text-soft">Submitted</TableHead>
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
              <TableCell className="text-soft">{p.sellerName}</TableCell>
              <TableCell className="text-soft">{p.category}</TableCell>
              <TableCell className="font-semibold text-white">
                {money(p.discountPrice && p.discountPrice < p.price ? p.discountPrice : p.price)}
              </TableCell>
              <TableCell><StatusBadge status={p.status} /></TableCell>
              <TableCell className="whitespace-nowrap text-soft">{formatDate(p.createdAt)}</TableCell>
              <TableCell>
                <div className="flex justify-end gap-2">
                  <button onClick={() => setViewing(p)} aria-label="View product" className="btn-ghost !px-2.5 !py-1.5">
                    <Eye size={14} />
                  </button>
                  {(p.status === "pending" || p.status === "rejected") && (
                    <button onClick={() => setStatus(p, "approved")} aria-label="Approve product" className="btn-ghost !px-2.5 !py-1.5 !text-lime-400">
                      <Check size={14} />
                    </button>
                  )}
                  {(p.status === "pending" || p.status === "approved") && (
                    <button onClick={() => setRejecting(p)} aria-label="Reject product" className="btn-ghost !px-2.5 !py-1.5 !text-amber-300">
                      <X size={14} />
                    </button>
                  )}
                  {p.status !== "archived" && (
                    <button onClick={() => setStatus(p, "archived")} aria-label="Archive product" className="btn-ghost !px-2.5 !py-1.5">
                      <Archive size={14} />
                    </button>
                  )}
                  <button onClick={() => remove(p)} aria-label="Delete product" className="btn-ghost !px-2.5 !py-1.5 !text-red-400">
                    <Trash2 size={14} />
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Pager page={data.page} totalPages={data.totalPages} total={data.total} onPage={onPage} />

      {viewing && <AdminProductDialog product={viewing} onClose={() => setViewing(null)} />}
      {rejecting && (
        <ReasonDialog
          title="Reject product"
          description={`The seller will see this reason for "${rejecting.name}".`}
          confirmLabel="Reject product"
          onClose={() => setRejecting(null)}
          onConfirm={async (reason) => {
            await authFetch(`/api/admin/products/${rejecting._id}/status`, {
              method: "PATCH",
              body: JSON.stringify({ status: "rejected", reason }),
            });
            toast.success("Product rejected");
            refresh();
          }}
        />
      )}
    </Panel>
  );
}