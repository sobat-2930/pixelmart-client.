import type { Metadata } from "next";
import ProfileContent from "@/components/profile/ProfileContent";

export const metadata: Metadata = { title: "Buyer Profile" };

export default function BuyerProfilePage() {
  return <ProfileContent />;
}