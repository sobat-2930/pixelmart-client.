import type { Metadata } from "next";
import MyProductsContent from "@/components/dashboard/seller/MyProductsContent";

export const metadata: Metadata = { title: "My Products" };

export default function SellerProductsPage() {
  return <MyProductsContent />;
}