import type { Metadata } from "next";
import ApplicationsContent from "@/components/dashboard/admin/ApplicationsContent";

export const metadata: Metadata = { title: "Seller Applications" };

export default function AdminSellersPage() {
  return <ApplicationsContent />;
}
