import type { Metadata } from "next";
import UsersContent from "@/components/dashboard/admin/UsersContent";

export const metadata: Metadata = { title: "User Management" };

export default function AdminUsersPage() {
  return <UsersContent />;
}