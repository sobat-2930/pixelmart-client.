import type { Metadata } from "next";
import AdminOverviewContent from "@/components/dashboard/admin/AdminOverviewContent";

export const metadata: Metadata = { title: "Admin Dashboard" };

export default function AdminDashboardPage() {
  return <AdminOverviewContent />;
}