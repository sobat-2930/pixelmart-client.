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
import { formatDate } from "@/lib/format";
import type { AdminProduct } from "@/types";

export default function AdminProductDialog({ product, onClose }: { product: AdminProduct; onClose: () => void }) {
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const rows = [
    { label: "Seller", value: product.sellerName },
    { label: "Category", value: product.category },
    { label: "File type", value: product.fileType },
    { label: "File size", value: product.fileSize },
    { label: "Submitted", value: formatDate(product.createdAt) },
  ];

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-line bg-ink-900 sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-xl text-white">{product.name}</DialogTitle>
          <DialogDescription className="text-soft">{product.shortDescription}</DialogDescription>
        </DialogHeader>

        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={product.status} />
          <span className="font-display text-lg font-bold text-white">
            {money(hasDiscount ? (product.discountPrice as number) : product.price)}
          </span>
          {hasDiscount && <span className="text-sm text-soft line-through">{money(product.price)}</span>}
        </div>

        {product.status === "rejected" && product.rejectionReason && (
          <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
            Rejection reason: {product.rejectionReason}
          </p>
        )}

        <div className="grid grid-cols-3 gap-2">
          {[product.thumbnail, ...product.previewImages].map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={`${src}-${i}`} src={src} alt="" className="aspect-[4/3] w-full rounded-xl border border-line object-cover" />
          ))}
        </div>

        <dl className="grid gap-2 sm:grid-cols-2">
          {rows.map((r) => (
            <div key={r.label} className="rounded-xl border border-line bg-ink-800/60 p-3">
              <dt className="text-xs text-soft">{r.label}</dt>
              <dd className="mt-1 text-sm font-medium text-white">{r.value}</dd>
            </div>
          ))}
        </dl>

        <p className="whitespace-pre-line text-sm leading-relaxed text-soft">{product.description}</p>

        {product.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {product.tags.map((t) => (
              <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-soft">{t}</span>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}