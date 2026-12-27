"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { formatDateTime } from "@/lib/format";
import type { AdminPayment } from "@/types";

export default function AdminPaymentDialog({ payment, onClose }: { payment: AdminPayment; onClose: () => void }) {
  const rows = [
    { label: "Transaction ID", value: payment.transactionId },
    { label: "Order ID", value: payment.orderId },
    { label: "Buyer", value: `${payment.buyerName} (${payment.buyerEmail})` },
    { label: "Gateway", value: payment.gateway },
    { label: "Amount", value: `${payment.currency.toUpperCase()} ${payment.amount.toFixed(2)}` },
    { label: "Gateway status", value: payment.gatewayStatus ?? "N/A" },
    { label: "Payment method", value: payment.paymentMethod ?? "N/A" },
    { label: "Validated at", value: formatDateTime(payment.validatedAt) },
  ];

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-line bg-ink-900 sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-xl text-white">Validation details</DialogTitle>
          <DialogDescription className="text-soft">Gateway validation summary for support and auditing.</DialogDescription>
        </DialogHeader>

        <StatusBadge status={payment.status} />

        <dl className="grid gap-2 sm:grid-cols-2">
          {rows.map((r) => (
            <div key={r.label} className="rounded-xl border border-line bg-ink-800/60 p-3">
              <dt className="text-xs text-soft">{r.label}</dt>
              <dd className="mt-1 break-all text-sm font-medium capitalize text-white">{r.value}</dd>
            </div>
          ))}
        </dl>

        <p className="text-xs text-soft">
          Card numbers, CVC codes and secret keys are never stored or shown anywhere in this platform.
        </p>
      </DialogContent>
    </Dialog>
  );
}