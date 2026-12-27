import type { Metadata } from "next";
import BuyerOverviewContent from "@/components/dashboard/buyer/BuyerOverviewContent";

export const metadata: Metadata = { title: "Buyer Dashboard" };

export default function BuyerDashboardPage() {
  return <BuyerOverviewContent />;
}