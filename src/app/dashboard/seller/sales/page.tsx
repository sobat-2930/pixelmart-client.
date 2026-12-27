import type { Metadata } from "next";
import SellerSalesContent from "@/components/dashboard/seller/SellerSalesContent";

export const metadata: Metadata = { title: "Sales" };

export default function SellerSalesPage() {
  return <SellerSalesContent />;
}