"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, CircleX } from "lucide-react";
import StatusCard from "@/components/shared/StatusCard";
import PageLoader from "@/components/shared/PageLoader";
import { useCart } from "@/context/CartContext";
import { authFetch } from "@/lib/auth-fetch";
import { money } from "@/lib/cart";
import type { OrderSummaryData } from "@/types";

export default function PaymentSuccess() {
  const router = useRouter();
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const { clear } = useCart();
  const [order, setOrder] = useState<OrderSummaryData | null>(null);

  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;

    authFetch<{ order: OrderSummaryData }>("/api/payments/verify", {
      method: "POST",
      body: JSON.stringify({ sessionId }),
    })
      .then((data) => {
        if (cancelled) return;
        clear();
        setOrder(data.order);
      })
      .catch(() => {
        if (!cancelled) router.replace("/payment/failed");
      });

    return () => {
      cancelled = true;
    };
  }, [sessionId, clear, router]);

  if (!sessionId) {
    return (
      <StatusCard
        icon={CircleX}
        tone="danger"
        title="Invalid payment link"
        message="We could not find a payment session for this page."
      >
        <Link href="/cart" className="btn-primary">Back to cart</Link>
      </StatusCard>
    );
  }

  if (!order) return <PageLoader />;

  return (
    <StatusCard
      icon={CheckCircle2}
      tone="success"
      title="Payment successful"
      message={`Thank you! Order ${order.orderId} for ${money(order.totalAmount)} has been verified. Your files are ready to download.`}
    >
      <Link href="/dashboard/buyer/purchases" className="btn-lime">View my purchases</Link>
      <Link href="/explore" className="btn-ghost">Keep exploring</Link>
    </StatusCard>
  );
}