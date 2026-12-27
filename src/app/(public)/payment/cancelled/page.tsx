import Link from "next/link";
import type { Metadata } from "next";
import { Ban } from "lucide-react";
import StatusCard from "@/components/shared/StatusCard";

export const metadata: Metadata = { title: "Payment Cancelled" };

export default function PaymentCancelledPage() {
  return (
    <StatusCard
      icon={Ban}
      tone="warning"
      title="Payment cancelled"
      message="You cancelled the payment. Your cart is still saved, so you can continue whenever you are ready."
    >
      <Link href="/checkout" className="btn-primary">Return to checkout</Link>
      <Link href="/explore" className="btn-ghost">Continue shopping</Link>
    </StatusCard>
  );
}