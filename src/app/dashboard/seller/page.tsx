import type { Metadata } from "next";
import SellerOverviewContent from "@/components/dashboard/seller/SellerOverviewContent";

export const metadata: Metadata = { title: "Seller Dashboard" };

export default function SellerDashboardPage() {
  return <SellerOverviewContent />;
}