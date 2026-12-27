import type { Metadata } from "next";
import PurchasesContent from "@/components/dashboard/buyer/PurchasesContent";

export const metadata: Metadata = { title: "My Purchases" };

export default function BuyerPurchasesPage() {
  return <PurchasesContent />;
}