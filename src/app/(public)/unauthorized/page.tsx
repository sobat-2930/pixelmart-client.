import Link from "next/link";
import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import StatusCard from "@/components/shared/StatusCard";

export const metadata: Metadata = { title: "Unauthorized" };

export default function UnauthorizedPage() {
  return (
    <StatusCard
      icon={ShieldAlert}
      tone="danger"
      title="Access denied"
      message="You do not have permission to view this page with your current role."
    >
      <Link href="/" className="btn-primary">Go home</Link>
      <Link href="/explore" className="btn-ghost">Explore Products</Link>
    </StatusCard>
  );
}