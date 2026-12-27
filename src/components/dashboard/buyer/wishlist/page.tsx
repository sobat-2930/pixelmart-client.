import type { Metadata } from "next";
import BuyerWishlistContent from "@/components/dashboard/buyer/BuyerWishlistContent";

export const metadata: Metadata = { title: "My Wishlist" };

export default function BuyerWishlistPage() {
  return <BuyerWishlistContent />;
}