import type { Metadata } from "next";
import AdminReviewsContent from "@/components/dashboard/admin/AdminReviewsContent";

export const metadata: Metadata = { title: "Review Management" };

export default function AdminReviewsPage() {
  return <AdminReviewsContent />;
}