"use client";

import { useState } from "react";
import Panel from "@/components/dashboard/Panel";
import ErrorState from "@/components/dashboard/ErrorState";
import Pager from "@/components/dashboard/Pager";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import SalesTable from "./SalesTable";
import { useAuthData } from "@/hooks/useAuthData";
import type { SellerSalesResponse } from "@/types";

function SalesPage({ page, onPage }: { page: number; onPage: (page: number) => void }) {
  const { data, error, loading, refresh } = useAuthData<SellerSalesResponse>(
    `/api/seller/sales?page=${page}&limit=10`,
  );

  if (loading) return <TableSkeleton />;
  if (error || !data) return <ErrorState message={error} onRetry={refresh} />;
  if (data.sales.length === 0) {
    return <EmptyState title="No sales yet" message="Sales from successfully paid orders will appear here." />;
  }

  return (
    <Panel title="Sales from paid orders">
      <SalesTable rows={data.sales} />
      <Pager page={data.page} totalPages={data.totalPages} total={data.total} onPage={onPage} />
    </Panel>
  );
}

export default function SellerSalesContent() {
  const [page, setPage] = useState(1);
  return <SalesPage key={page} page={page} onPage={setPage} />;
}