"use client";

import {
  CheckCircle2,
  Clock,
  Package,
  ShoppingBag,
  Star,
  Wallet,
  XCircle,
} from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import Panel from "@/components/dashboard/Panel";
import ErrorState from "@/components/dashboard/ErrorState";
import { StatsSkeleton, TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import SellerCharts from "./SellerCharts";
import { useAuthData } from "@/hooks/useAuthData";
import { money } from "@/lib/cart";
import type { SellerOverview } from "@/types";

export default function SellerOverviewContent() {
  const { data, error, loading, refresh } = useAuthData<SellerOverview>("/api/seller/overview");

  if (loading) {
    return (
      <div className="space-y-6">
        <StatsSkeleton count={4} />
        <StatsSkeleton count={3} />
        <TableSkeleton />
      </div>
    );
  }
  if (error || !data) return <ErrorState message={error} onRetry={refresh} />;

  const { stats, monthly, bestSelling } = data;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Package} label="Total products" value={stats.totalProducts} tone="brand" />
        <StatCard icon={CheckCircle2} label="Approved" value={stats.approvedProducts} tone="lime" />
        <StatCard icon={Clock} label="Pending" value={stats.pendingProducts} tone="amber" />
        <StatCard icon={XCircle} label="Rejected" value={stats.rejectedProducts} tone="pink" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard icon={ShoppingBag} label="Total sales" value={stats.totalSales} tone="brand" />
        <StatCard icon={Wallet} label="Estimated earnings" value={money(stats.estimatedEarnings)} tone="lime" />
        <StatCard icon={Star} label="Average rating" value={Number(stats.averageRating).toFixed(1)} tone="amber" />
      </div>

      <SellerCharts monthly={monthly} />

      <Panel title="Best-selling products">
        {bestSelling.length ? (
          <ul className="divide-y divide-line">
            {bestSelling.map((p, i) => (
              <li key={p.productId} className="flex items-center gap-4 py-3">
                <span className="w-8 font-display text-2xl font-bold text-ink-600">{i + 1}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.thumbnail} alt={p.name} className="h-12 w-16 shrink-0 rounded-lg object-cover" />
                <p className="min-w-0 flex-1 truncate text-sm font-semibold text-white">{p.name}</p>
                <div className="text-right text-sm">
                  <p className="font-semibold text-white">{p.sales} sales</p>
                  <p className="text-xs text-lime-400">{money(p.earnings)} earned</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="No sales yet" message="Your best-selling products will be listed here." />
        )}
      </Panel>
    </div>
  );
}