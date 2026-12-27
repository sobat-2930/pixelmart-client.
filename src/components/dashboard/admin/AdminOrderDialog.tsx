"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { money } from "@/lib/cart";
import { formatDateTime } from "@/lib/format";
import type { AdminOrder } from "@/types";

export default function AdminOrderDialog({ order, onClose }: { order: AdminOrder; onClose: () => void }) {
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-line bg-ink-900 sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-display text-xl text-white">Order {order.orderId}</DialogTitle>
          <DialogDescription className="text-soft">Placed on {formatDateTime(order.createdAt)}</DialogDescription>
        </DialogHeader>

        <div className="flex flex-wrap gap-2">
          <StatusBadge status={order.paymentStatus} />
          <StatusBadge status={order.orderStatus} />
        </div>

        <div className="rounded-xl border border-line bg-ink-800/60 p-4 text-sm">
          <p className="text-xs text-soft">Buyer</p>
          <p className="mt-1 font-semibold text-white">{order.buyerName}</p>
          <p className="text-soft">{order.buyerEmail}</p>
        </div>

        <ul className="space-y-2">
          {order.items.map((item) => (
            <li key={item.productId} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-ink-800/60 p-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{item.name}</p>
                <p className="text-xs text-soft">by {item.sellerName}</p>
              </div>
              <span className="text-sm font-semibold text-white">{money(item.price)}</span>
            </li>
          ))}
        </ul>

        <dl className="space-y-2 rounded-xl border border-line bg-ink-800/60 p-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-soft">Subtotal</dt>
            <dd className="text-white">{money(order.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-soft">Discount</dt>
            <dd className="text-lime-400">-{money(order.discount)}</dd>
          </div>
          <div className="flex justify-between border-t border-line pt-2 text-base">
            <dt className="font-semibold text-white">Total</dt>
            <dd className="font-display font-bold text-white">{money(order.totalAmount)}</dd>
          </div>
        </dl>

        <p className="text-xs text-soft">
          Orders can only become paid after the payment gateway verifies the transaction. Admins cannot mark an
          unverified order as paid.
        </p>
      </DialogContent>
    </Dialog>
  );
}