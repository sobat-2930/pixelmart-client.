import type { Metadata } from "next";
import AdminCouponsContent from "@/components/dashboard/admin/AdminCouponsContent";

export const metadata: Metadata = { title: "Coupon Management" };

export default function AdminCouponsPage() {
  return <AdminCouponsContent />;
}