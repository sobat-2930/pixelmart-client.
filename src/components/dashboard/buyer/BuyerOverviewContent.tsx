"use client";

import Link from "next/link";
import { ArrowRight, Download, ShoppingBag, Star, Wallet } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import Panel from "@/components/dashboard/Panel";
import StatusBadge from "@/components/dashboard/StatusBadge";
import ErrorState from "@/components/dashboard/ErrorState";
import DownloadButton from "@/components/dashboard/DownloadButton";
import EmptyState from "@/components/shared/EmptyState";
import { StatsSkeleton, TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAuthData } from "@/hooks/useAuthData";
import { authClient } from "@/lib/auth-client";
import { money } from "@/lib/cart";
import { formatDate } from "@/lib/format";
import type { BuyerOverview } from "@/types";

export default function BuyerOverviewContent() {
  const { data: session } = authClient.useSession();
  const { data, error, loading, refresh } = useAuthData<BuyerOverview>("/api/buyer/overview");

  if (loading) {
    return (
      <div className="space-y-6">
        <StatsSkeleton />
        <TableSkeleton />
      </div>
    );
  }
  if (error || !data) return <ErrorState message={error} onRetry={refresh} />;

  const { stats, recentPurchases, recentDownloads } = data;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-white">
          Welcome back, {session?.user?.name?.split(" ")[0] ?? "there"}
        </h2>
        <p className="mt-1 text-sm text-soft">Here is a summary of your purchases and downloads.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={ShoppingBag} label="Total purchases" value={stats.totalPurchases} tone="brand" />
        <StatCard icon={Wallet} label="Total spent" value={money(stats.totalSpent)} tone="lime" />
        <StatCard icon={Download} label="Downloadable products" value={stats.downloadableProducts} tone="amber" />
        <StatCard icon={Star} label="Total reviews" value={stats.totalReviews} tone="pink" />
      </div>

      <Panel
        title="Recent purchases"
        action={
          <Link href="/dashboard/buyer/purchases" className="flex items-center gap-1 text-sm font-semibold text-lime-400 hover:underline">
            View all <ArrowRight size={14} />
          </Link>
        }
      >
        {recentPurchases.length ? (
          <Table>
            <TableHeader>
              <TableRow className="border-line hover:bg-transparent">
                <TableHead className="text-soft">Order ID</TableHead>
                <TableHead className="text-soft">Date</TableHead>
                <TableHead className="text-soft">Items</TableHead>
                <TableHead className="text-soft">Total</TableHead>
                <TableHead className="text-soft">Payment</TableHead>
                <TableHead className="text-soft">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentPurchases.map((o) => (
                <TableRow key={o._id} className="border-line">
                  <TableCell className="font-medium text-white">{o.orderId}</TableCell>
                  <TableCell className="text-soft">{formatDate(o.createdAt)}</TableCell>
                  <TableCell className="text-soft">{o.itemCount}</TableCell>
                  <TableCell className="font-semibold text-white">{money(o.totalAmount)}</TableCell>
                  <TableCell><StatusBadge status={o.paymentStatus} /></TableCell>
                  <TableCell><StatusBadge status={o.orderStatus} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <EmptyState title="No purchases yet" message="Products you buy will show up here." />
        )}
      </Panel>

      <Panel title="Recently accessed downloads">
        {recentDownloads.length ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {recentDownloads.map((d) => (
              <div key={d.productId} className="flex items-center gap-4 rounded-xl border border-line bg-ink-900/60 p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.thumbnail} alt={d.name} className="h-14 w-20 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white">{d.name}</p>
                  <p className="text-xs text-soft">
                    {d.accessedAt ? `Last accessed ${formatDate(d.accessedAt)}` : "Not downloaded yet"}
                  </p>
                </div>
                <DownloadButton productId={d.productId} />
              </div>
            ))}
          </div>
        ) : (
          <EmptyState title="No downloads yet" message="Purchased files will be available here." />
        )}
      </Panel>
    </div>
  );
}