import type { Metadata } from "next";
import SellerReviewsContent from "@/components/dashboard/seller/SellerReviewsContent";

export const metadata: Metadata = { title: "Seller Reviews" };

export default function SellerReviewsPage() {
  return <SellerReviewsContent />;
}