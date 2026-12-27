import type { Metadata } from "next";
import ProfileContent from "@/components/profile/ProfileContent";

export const metadata: Metadata = { title: "Admin Profile" };

export default function AdminProfilePage() {
  return <ProfileContent />;
}