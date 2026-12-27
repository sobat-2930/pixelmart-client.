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
import AdminPaymentDialog from "./AdminPaymentDialog";
import { useAuthData } from "@/hooks/useAuthData";
import { money } from "@/lib/cart";
import { formatDate } from "@/lib/format";
import type { AdminPayment, AdminPaymentListResponse } from "@/types";

interface AdminPaymentsTableProps {
  query: string;
  onPage: (page: number) => void;
}

export default function AdminPaymentsTable({ query, onPage }: AdminPaymentsTableProps) {
  const { data, error, loading, refresh } = useAuthData<AdminPaymentListResponse>(`/api/admin/payments?${query}`);
  const [viewing, setViewing] = useState<AdminPayment | null>(null);

  if (loading) return <TableSkeleton />;
  if (error || !data) return <ErrorState message={error} onRetry={refresh} />;
  if (data.payments.length === 0) {
    return <EmptyState title="No payments found" message="Try a different transaction ID or status." />;
  }

  return (
    <Panel title="All payments">
      <Table>
        <TableHeader>
          <TableRow className="border-line hover:bg-transparent">
            <TableHead className="text-soft">Transaction ID</TableHead>
            <TableHead className="text-soft">Order ID</TableHead>
            <TableHead className="text-soft">Buyer</TableHead>
            <TableHead className="text-soft">Gateway</TableHead>
            <TableHead className="text-soft">Amount</TableHead>
            <TableHead className="text-soft">Status</TableHead>
            <TableHead className="text-soft">Validated</TableHead>
            <TableHead className="text-right text-soft">Details</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.payments.map((p) => (
            <TableRow key={p._id} className="border-line">
              <TableCell className="max-w-[160px] truncate font-medium text-white" title={p.transactionId}>
                {p.transactionId}
              </TableCell>
              <TableCell className="text-soft">{p.orderId}</TableCell>
              <TableCell className="text-soft">{p.buyerEmail}</TableCell>
              <TableCell className="capitalize text-soft">{p.gateway}</TableCell>
              <TableCell className="font-semibold text-white">{money(p.amount)}</TableCell>
              <TableCell><StatusBadge status={p.status} /></TableCell>
              <TableCell className="whitespace-nowrap text-soft">{formatDate(p.validatedAt)}</TableCell>
              <TableCell className="text-right">
                <button onClick={() => setViewing(p)} className="btn-ghost !px-3 !py-1.5 text-xs">
                  <Eye size={14} /> View
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Pager page={data.page} totalPages={data.totalPages} total={data.total} onPage={onPage} />

      {viewing && <AdminPaymentDialog payment={viewing} onClose={() => setViewing(null)} />}
    </Panel>
  );
}