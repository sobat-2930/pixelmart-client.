import type { Metadata } from "next";
import SellerEarningsContent from "@/components/dashboard/seller/SellerEarningsContent";

export const metadata: Metadata = { title: "Earnings" };

export default function SellerEarningsPage() {
  return <SellerEarningsContent />;
}