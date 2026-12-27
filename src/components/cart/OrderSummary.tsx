import type { ReactNode } from "react";
import type { CartItem } from "@/context/CartContext";
import { calcTotals, money } from "@/lib/cart";

interface OrderSummaryProps {
  items: CartItem[];
  coupon?: { code: string; discountAmount: number } | null;
  children: ReactNode;
}

export default function OrderSummary({ items, coupon, children }: OrderSummaryProps) {
  const { subtotal, discount, total } = calcTotals(items);
  const couponOff = coupon ? Math.min(coupon.discountAmount, total) : 0;
  const finalAmount = total - couponOff;

  return (
    <aside className="card h-fit p-6 lg:sticky lg:top-24">
      <h2 className="font-display text-xl font-semibold text-white">Order Summary</h2>
      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-soft">Subtotal ({items.length} items)</dt>
          <dd className="text-white">{money(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-soft">Applicable Discount</dt>
          <dd className="text-lime-400">-{money(discount)}</dd>
        </div>
        {coupon && (
          <div className="flex justify-between">
            <dt className="text-soft">Coupon ({coupon.code})</dt>
            <dd className="text-lime-400">-{money(couponOff)}</dd>
          </div>
        )}
        <div className="flex justify-between border-t border-line pt-4 text-base">
          <dt className="font-semibold text-white">Final Amount</dt>
          <dd className="font-display text-2xl font-bold text-white">{money(finalAmount)}</dd>
        </div>
      </dl>
      <div className="mt-6">{children}</div>
    </aside>
  );
}