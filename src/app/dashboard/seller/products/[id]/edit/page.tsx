import type { Metadata } from "next";
import EditProductContent from "@/components/dashboard/seller/EditProductContent";

export const metadata: Metadata = { title: "Edit Product" };

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <EditProductContent id={id} />;
}