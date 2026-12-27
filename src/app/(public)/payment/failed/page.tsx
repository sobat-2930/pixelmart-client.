import Link from "next/link";
import type { Metadata } from "next";
import { CircleX } from "lucide-react";
import StatusCard from "@/components/shared/StatusCard";

export const metadata: Metadata = { title: "Payment Failed" };

export default function PaymentFailedPage() {
  return (
    <StatusCard
      icon={CircleX}
      tone="danger"
      title="Payment failed"
      message="We could not verify your payment, so you were not charged for this order. Please try again."
    >
      <Link href="/checkout" className="btn-primary">Try again</Link>
      <Link href="/cart" className="btn-ghost">Back to cart</Link>
    </StatusCard>
  );
}