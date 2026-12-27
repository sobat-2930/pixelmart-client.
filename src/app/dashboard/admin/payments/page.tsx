import type { Metadata } from "next";
import AdminPaymentsContent from "@/components/dashboard/admin/AdminPaymentsContent";

export const metadata: Metadata = { title: "Payment Management" };

export default function AdminPaymentsPage() {
  return <AdminPaymentsContent />;
}