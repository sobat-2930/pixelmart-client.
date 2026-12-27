import type { Metadata } from "next";
import AdminProductsContent from "@/components/dashboard/admin/AdminProductsContent";

export const metadata: Metadata = { title: "Product Management" };

export default function AdminProductsPage() {
  return <AdminProductsContent />;
}