"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye } from "lucide-react";
import Panel from "@/components/dashboard/Panel";
import StatusBadge from "@/components/dashboard/StatusBadge";
import ErrorState from "@/components/dashboard/ErrorState";
import Pager from "@/components/dashboard/Pager";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import OrderDetailsDialog from "./OrderDetailsDialog";
import { useAuthData } from "@/hooks/useAuthData";
import { money } from "@/lib/cart";
import { formatDate } from "@/lib/format";
import type { Order, OrderListResponse } from "@/types";

interface PurchasesTableProps {
  page: number;
  onPage: (page: number) => void;
}

const PAGE_LIMIT = 8;

export default function PurchasesTable({ page, onPage }: PurchasesTableProps) {
  const { data, error, loading, refresh } = useAuthData<OrderListResponse>(
    `/api/buyer/orders?page=${page}&limit=${PAGE_LIMIT}`,
  );
  const [selected, setSelected] = useState<Order | null>(null);

  if (loading) return <TableSkeleton />;
  if (error || !data) return <ErrorState message={error} onRetry={refresh} />;

  if (data.orders.length === 0) {
    return (
      <div className="space-y-4">
        <EmptyState title="No purchases yet" message="Once you buy a product, your orders will appear here." />
        <div className="text-center">
          <Link href="/explore" className="btn-primary">Explore Products</Link>
        </div>
      </div>
    );
  }

  return (
    <Panel title="Order history">
      <Table>
        <TableHeader>
          <TableRow className="border-line hover:bg-transparent">
            <TableHead className="text-soft">Order ID</TableHead>
            <TableHead className="text-soft">Purchase date</TableHead>
            <TableHead className="text-soft">Products</TableHead>
            <TableHead className="text-soft">Total</TableHead>
            <TableHead className="text-soft">Payment</TableHead>
            <TableHead className="text-soft">Order status</TableHead>
            <TableHead className="text-right text-soft">Details</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.orders.map((o) => (
            <TableRow key={o._id} className="border-line">
              <TableCell className="font-medium text-white">{o.orderId}</TableCell>
              <TableCell className="whitespace-nowrap text-soft">{formatDate(o.createdAt)}</TableCell>
              <TableCell className="max-w-[240px] truncate text-soft">
                {o.items[0]?.name}
                {o.items.length > 1 && ` +${o.items.length - 1} more`}
              </TableCell>
              <TableCell className="font-semibold text-white">{money(o.totalAmount)}</TableCell>
              <TableCell><StatusBadge status={o.paymentStatus} /></TableCell>
              <TableCell><StatusBadge status={o.orderStatus} /></TableCell>
              <TableCell className="text-right">
                <button onClick={() => setSelected(o)} className="btn-ghost !px-3 !py-1.5 text-xs">
                  <Eye size={14} /> View
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Pager page={data.page} totalPages={data.totalPages} total={data.total} onPage={onPage} />

      {selected && <OrderDetailsDialog order={selected} onClose={() => setSelected(null)} />}
    </Panel>
  );
}