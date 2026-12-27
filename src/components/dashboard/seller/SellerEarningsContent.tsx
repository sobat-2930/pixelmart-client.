"use client";

import { useState } from "react";
import { Landmark, Percent, Wallet } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import Panel from "@/components/dashboard/Panel";
import ErrorState from "@/components/dashboard/ErrorState";
import Pager from "@/components/dashboard/Pager";
import { StatsSkeleton, TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import SalesTable from "./SalesTable";
import { useAuthData } from "@/hooks/useAuthData";
import { money } from "@/lib/cart";
import type { SellerEarningsResponse } from "@/types";

function EarningsPage({ page, onPage }: { page: number; onPage: (page: number) => void }) {
  const { data, error, loading, refresh } = useAuthData<SellerEarningsResponse>(
    `/api/seller/earnings?page=${page}&limit=10`,
  );

  if (loading) {
    return (
      <div className="space-y-6">
        <StatsSkeleton count={3} />
        <TableSkeleton />
      </div>
    );
  }
  if (error || !data) return <ErrorState message={error} onRetry={refresh} />;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={Landmark} label="Total gross sales" value={money(data.totals.gross)} tone="brand" />
        <StatCard icon={Percent} label="Platform commission (10%)" value={money(data.totals.commission)} tone="pink" />
        <StatCard icon={Wallet} label="Estimated net earnings (90%)" value={money(data.totals.net)} tone="lime" />
      </div>

      <p className="rounded-xl border border-line bg-ink-800/60 p-4 text-sm text-soft">
        Earnings are calculated from verified paid orders only. Automated bank payouts are not part of this version,
        this page is a reporting view.
      </p>

      {data.history.length === 0 ? (
        <EmptyState title="No earnings yet" message="Your earnings history will appear after your first paid sale." />
      ) : (
        <Panel title="Earnings history">
          <SalesTable rows={data.history} />
          <Pager page={data.page} totalPages={data.totalPages} total={data.total} onPage={onPage} />
        </Panel>
      )}
    </div>
  );
}

export default function SellerEarningsContent() {
  const [page, setPage] = useState(1);
  return <EarningsPage key={page} page={page} onPage={setPage} />;
}