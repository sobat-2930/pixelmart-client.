"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import StatusBadge from "@/components/dashboard/StatusBadge";
import DownloadButton from "@/components/dashboard/DownloadButton";
import { money } from "@/lib/cart";
import { formatDateTime } from "@/lib/format";
import type { Order } from "@/types";

interface OrderDetailsDialogProps {
  order: Order;
  onClose: () => void;
}

export default function OrderDetailsDialog({ order, onClose }: OrderDetailsDialogProps) {
  const paid = order.paymentStatus === "paid";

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

        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-soft">Products</h3>
          <ul className="space-y-3">
            {order.items.map((item) => (
              <li key={item.productId} className="flex items-center gap-3 rounded-xl border border-line bg-ink-800/60 p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.thumbnail} alt={item.name} className="h-12 w-16 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white">{item.name}</p>
                  <p className="text-xs text-soft">by {item.sellerName}</p>
                </div>
                <span className="text-sm font-semibold text-white">{money(item.price)}</span>
                {paid && <DownloadButton productId={item.productId} />}
              </li>
            ))}
          </ul>
        </div>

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
            <dt className="font-semibold text-white">Total paid</dt>
            <dd className="font-display font-bold text-white">{money(order.totalAmount)}</dd>
          </div>
        </dl>

        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-soft">Transaction</h3>
          <dl className="grid gap-2 text-sm sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-ink-800/60 p-3">
              <dt className="text-xs text-soft">Transaction ID</dt>
              <dd className="mt-1 break-all font-medium text-white">{order.transactionId ?? "N/A"}</dd>
            </div>
            <div className="rounded-xl border border-line bg-ink-800/60 p-3">
              <dt className="text-xs text-soft">Gateway</dt>
              <dd className="mt-1 font-medium capitalize text-white">{order.paymentGateway ?? "N/A"}</dd>
            </div>
            <div className="rounded-xl border border-line bg-ink-800/60 p-3 sm:col-span-2">
              <dt className="text-xs text-soft">Validated at</dt>
              <dd className="mt-1 font-medium text-white">{formatDateTime(order.validatedAt)}</dd>
            </div>
          </dl>
        </div>
      </DialogContent>
    </Dialog>
  );
}