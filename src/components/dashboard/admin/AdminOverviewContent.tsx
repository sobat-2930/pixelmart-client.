"use client";

import { Clock, Package, ShoppingCart, Store, UserRound, Users, Wallet } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import ErrorState from "@/components/dashboard/ErrorState";
import { StatsSkeleton, TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import AdminCharts from "./AdminCharts";
import { useAuthData } from "@/hooks/useAuthData";
import { money } from "@/lib/cart";
import type { AdminOverview } from "@/types";

export default function AdminOverviewContent() {
  const { data, error, loading, refresh } = useAuthData<AdminOverview>("/api/admin/overview");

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

  const { stats, monthly, registrations, categories } = data;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Total users" value={stats.totalUsers} tone="brand" />
        <StatCard icon={Store} label="Total sellers" value={stats.totalSellers} tone="lime" />
        <StatCard icon={UserRound} label="Total buyers" value={stats.totalBuyers} tone="pink" />
        <StatCard icon={Package} label="Total products" value={stats.totalProducts} tone="amber" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard icon={Clock} label="Pending approvals" value={stats.pendingApprovals} tone="amber" />
        <StatCard icon={ShoppingCart} label="Total orders" value={stats.totalOrders} tone="brand" />
        <StatCard icon={Wallet} label="Verified gross revenue" value={money(stats.grossRevenue)} tone="lime" />
      </div>

      <AdminCharts monthly={monthly} registrations={registrations} categories={categories} />
    </div>
  );
}