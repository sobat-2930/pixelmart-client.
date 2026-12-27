import type { Metadata } from "next";
import AdminOrdersContent from "@/components/dashboard/admin/AdminOrdersContent";

export const metadata: Metadata = { title: "Order Management" };

export default function AdminOrdersPage() {
  return <AdminOrdersContent />;
}