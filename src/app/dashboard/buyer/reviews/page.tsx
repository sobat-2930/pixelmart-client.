import type { Metadata } from "next";
import BuyerReviewsContent from "@/components/dashboard/buyer/BuyerReviewsContent";

export const metadata: Metadata = { title: "My Reviews" };

export default function BuyerReviewsPage() {
  return <BuyerReviewsContent />;
}