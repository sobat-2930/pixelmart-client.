"use client";

import toast from "react-hot-toast";
import { Power, Trash2 } from "lucide-react";
import Panel from "@/components/dashboard/Panel";
import StatusBadge from "@/components/dashboard/StatusBadge";
import ErrorState from "@/components/dashboard/ErrorState";
import Pager from "@/components/dashboard/Pager";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAuthData } from "@/hooks/useAuthData";
import { authFetch } from "@/lib/auth-fetch";
import { money } from "@/lib/cart";
import { formatDate } from "@/lib/format";
import { confirmDialog } from "@/lib/swal";
import type { Coupon, CouponListResponse } from "@/types";

export default function CouponsTable({ page, onPage }: { page: number; onPage: (page: number) => void }) {
  const { data, error, loading, refresh } = useAuthData<CouponListResponse>(
    `/api/admin/coupons?page=${page}&limit=8`,
  );

  const toggle = async (coupon: Coupon) => {
    try {
      await authFetch(`/api/admin/coupons/${coupon._id}`, {
        method: "PATCH",
        body: JSON.stringify({ active: !coupon.active }),
      });
      toast.success(coupon.active ? "Coupon disabled" : "Coupon enabled");
      refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update coupon");
    }
  };

  const remove = async (coupon: Coupon) => {
    const ok = await confirmDialog({
      title: "Delete this coupon?",
      text: `${coupon.code} will stop working immediately.`,
      confirmText: "Delete",
      danger: true,
    });
    if (!ok) return;
    try {
      await authFetch(`/api/admin/coupons/${coupon._id}`, { method: "DELETE" });
      toast.success("Coupon deleted");
      refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not delete coupon");
    }
  };

  if (loading) return <TableSkeleton />;
  if (error || !data) return <ErrorState message={error} onRetry={refresh} />;
  if (data.coupons.length === 0) {
    return <EmptyState title="No coupons yet" message="Create your first coupon using the form above." />;
  }

  return (
    <Panel title="All coupons">
      <Table>
        <TableHeader>
          <TableRow className="border-line hover:bg-transparent">
            <TableHead className="text-soft">Code</TableHead>
            <TableHead className="text-soft">Discount</TableHead>
            <TableHead className="text-soft">Min order</TableHead>
            <TableHead className="text-soft">Used</TableHead>
            <TableHead className="text-soft">Expires</TableHead>
            <TableHead className="text-soft">Status</TableHead>
            <TableHead className="text-right text-soft">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.coupons.map((c) => (
            <TableRow key={c._id} className="border-line">
              <TableCell className="font-mono font-semibold text-white">{c.code}</TableCell>
              <TableCell className="text-lime-400">
                {c.type === "percent" ? `${c.value}%` : money(c.value)}
              </TableCell>
              <TableCell className="text-soft">{money(c.minOrder)}</TableCell>
              <TableCell className="text-soft">{c.usedCount} / {c.usageLimit}</TableCell>
              <TableCell className="whitespace-nowrap text-soft">{formatDate(c.expiresAt)}</TableCell>
              <TableCell><StatusBadge status={c.state} /></TableCell>
              <TableCell>
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => toggle(c)}
                    aria-label={c.active ? "Disable coupon" : "Enable coupon"}
                    title={c.active ? "Disable" : "Enable"}
                    className="btn-ghost !px-2.5 !py-1.5"
                  >
                    <Power size={14} />
                  </button>
                  <button onClick={() => remove(c)} aria-label="Delete coupon" className="btn-ghost !px-2.5 !py-1.5 !text-red-400">
                    <Trash2 size={14} />
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Pager page={data.page} totalPages={data.totalPages} total={data.total} onPage={onPage} />
    </Panel>
  );
}