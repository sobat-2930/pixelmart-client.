"use client";

import { useState } from "react";
import { Eye } from "lucide-react";
import Panel from "@/components/dashboard/Panel";
import StatusBadge from "@/components/dashboard/StatusBadge";
import ErrorState from "@/components/dashboard/ErrorState";
import Pager from "@/components/dashboard/Pager";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import AdminOrderDialog from "./AdminOrderDialog";
import { useAuthData } from "@/hooks/useAuthData";
import { money } from "@/lib/cart";
import { formatDate } from "@/lib/format";
import type { AdminOrder, AdminOrderListResponse } from "@/types";

interface AdminOrdersTableProps {
  query: string;
  onPage: (page: number) => void;
}

export default function AdminOrdersTable({ query, onPage }: AdminOrdersTableProps) {
  const { data, error, loading, refresh } = useAuthData<AdminOrderListResponse>(`/api/admin/orders?${query}`);
  const [viewing, setViewing] = useState<AdminOrder | null>(null);

  if (loading) return <TableSkeleton />;
  if (error || !data) return <ErrorState message={error} onRetry={refresh} />;
  if (data.orders.length === 0) {
    return <EmptyState title="No orders found" message="Try a different Order ID, buyer email or status." />;
  }

  return (
    <Panel title="All orders">
      <Table>
        <TableHeader>
          <TableRow className="border-line hover:bg-transparent">
            <TableHead className="text-soft">Order ID</TableHead>
            <TableHead className="text-soft">Buyer</TableHead>
            <TableHead className="text-soft">Products</TableHead>
            <TableHead className="text-soft">Total</TableHead>
            <TableHead className="text-soft">Status</TableHead>
            <TableHead className="text-soft">Date</TableHead>
            <TableHead className="text-right text-soft">Details</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.orders.map((o) => (
            <TableRow key={o._id} className="border-line">
              <TableCell className="font-medium text-white">{o.orderId}</TableCell>
              <TableCell>
                <p className="text-white">{o.buyerName}</p>
                <p className="text-xs text-soft">{o.buyerEmail}</p>
              </TableCell>
              <TableCell className="max-w-[220px] truncate text-soft">
                {o.items[0]?.name}
                {o.items.length > 1 && ` +${o.items.length - 1} more`}
              </TableCell>
              <TableCell className="font-semibold text-white">{money(o.totalAmount)}</TableCell>
              <TableCell>
                <div className="flex flex-col items-start gap-1">
                  <StatusBadge status={o.orderStatus} />
                  <StatusBadge status={o.paymentStatus} />
                </div>
              </TableCell>
              <TableCell className="whitespace-nowrap text-soft">{formatDate(o.createdAt)}</TableCell>
              <TableCell className="text-right">
                <button onClick={() => setViewing(o)} className="btn-ghost !px-3 !py-1.5 text-xs">
                  <Eye size={14} /> View
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Pager page={data.page} totalPages={data.totalPages} total={data.total} onPage={onPage} />

      {viewing && <AdminOrderDialog order={viewing} onClose={() => setViewing(null)} />}
    </Panel>
  );
}