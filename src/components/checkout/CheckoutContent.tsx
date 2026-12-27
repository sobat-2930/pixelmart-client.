"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { Lock } from "lucide-react";
import OrderSummary from "@/components/cart/OrderSummary";
import CouponBox from "./CouponBox";
import { useCart } from "@/context/CartContext";
import { authFetch } from "@/lib/auth-fetch";
import { money, unitPrice } from "@/lib/cart";
import type { AppliedCoupon } from "@/types";

export default function CheckoutContent() {
  const { items } = useCart();
  const [coupon, setCoupon] = useState<AppliedCoupon | null>(null);
  const [paying, setPaying] = useState(false);

  const handlePay = async () => {
    setPaying(true);
    try {
      const data = await authFetch<{ url: string }>("/api/checkout/session", {
        method: "POST",
        body: JSON.stringify({
          productIds: items.map((i) => i.productId),
          couponCode: coupon?.code,
        }),
      });
      window.location.href = data.url;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not start payment");
      setPaying(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="card mx-auto max-w-lg px-6 py-14 text-center">
        <h2 className="font-display text-2xl font-semibold text-white">Nothing to checkout</h2>
        <p className="mt-2 text-sm text-soft">Your cart is empty.</p>
        <Link href="/explore" className="btn-primary mt-6">Explore Products</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div className="space-y-6">
        <div className="card p-6">
          <h2 className="font-display text-xl font-semibold text-white">Items</h2>
          <ul className="mt-4 divide-y divide-line">
            {items.map((item) => (
              <li key={item.productId} className="flex items-center gap-4 py-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.thumbnail} alt={item.name} className="h-14 w-20 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 font-semibold text-white">{item.name}</p>
                  <p className="text-xs text-soft">by {item.sellerName}</p>
                </div>
                <span className="font-display font-bold text-white">{money(unitPrice(item))}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-6">
          <h2 className="mb-4 font-display text-xl font-semibold text-white">Coupon</h2>
          <CouponBox productIds={items.map((i) => i.productId)} applied={coupon} onChange={setCoupon} />
          <p className="mt-4 flex items-center gap-2 text-xs text-soft">
            <Lock size={14} className="text-lime-400" /> Payment and coupons are verified securely on our server.
          </p>
        </div>
      </div>

      <OrderSummary items={items} coupon={coupon}>
        <button onClick={handlePay} disabled={paying} className="btn-lime w-full !py-3">
          {paying ? "Redirecting to payment..." : "Pay with Stripe"}
        </button>
      </OrderSummary>
    </div>
  );
}