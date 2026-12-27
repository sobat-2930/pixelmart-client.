import type { Metadata } from "next";
import SellerProfileContent from "@/components/dashboard/seller/SellerProfileContent";

export const metadata: Metadata = { title: "Seller Profile" };

export default function SellerProfilePage() {
  return <SellerProfileContent />;
}