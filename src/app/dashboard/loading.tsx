import { StatsSkeleton, TableSkeleton } from "@/components/dashboard/DashboardSkeleton";

export default function DashboardLoading() {
  return (
    <div className="space-y-6">
      <StatsSkeleton />
      <TableSkeleton />
    </div>
  );
}