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
import type { AdminSellerApplication } from "@/types";

export default function ApplicationDetailsDialog({
  application,
  onClose,
}: {
  application: AdminSellerApplication;
  onClose: () => void;
}) {
  const rows = [
    { label: "Applicant", value: application.userName },
    { label: "Email", value: application.userEmail },
    { label: "Phone", value: application.phone },
    { label: "Plans to sell", value: application.productTypes },
    { label: "Submitted", value: formatDateTime(application.createdAt) },
    { label: "Portfolio", value: application.portfolioUrl || "Not provided" },
  ];

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-line bg-ink-900 sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-xl text-white">{application.storeName}</DialogTitle>
          <DialogDescription className="text-soft">Seller application details</DialogDescription>
        </DialogHeader>

        <StatusBadge status={application.status} />

        <dl className="grid gap-2 sm:grid-cols-2">
          {rows.map((r) => (
            <div key={r.label} className="rounded-xl border border-line bg-ink-800/60 p-3">
              <dt className="text-xs text-soft">{r.label}</dt>
              <dd className="mt-1 break-all text-sm font-medium text-white">{r.value}</dd>
            </div>
          ))}
        </dl>

        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-widest text-soft">Store description</h3>
          <p className="whitespace-pre-line text-sm leading-relaxed text-soft">{application.storeDescription}</p>
        </div>

        {application.status === "rejected" && application.rejectionReason && (
          <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
            Rejection reason: {application.rejectionReason}
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}