"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import EmptyState from "@/components/shared/EmptyState";
import PageLoader from "@/components/shared/PageLoader";
import Stars from "@/components/shared/Stars";
import { useCompare } from "@/hooks/useCompare";
import { API_URL } from "@/lib/api";
import { money } from "@/lib/cart";
import { formatDate } from "@/lib/format";
import type { ProductDetail } from "@/types";

const finalPrice = (p: ProductDetail) =>
  p.discountPrice && p.discountPrice < p.price ? p.discountPrice : p.price;

interface Row {
  label: string;
  render: (p: ProductDetail) => ReactNode;
  isBest?: (p: ProductDetail, all: ProductDetail[]) => boolean;
}

const rows: Row[] = [
  {
    label: "Price",
    render: (p) => (
      <span>
        {money(finalPrice(p))}
        {finalPrice(p) < p.price && <span className="ml-2 text-xs text-soft line-through">{money(p.price)}</span>}
      </span>
    ),
    isBest: (p, all) => finalPrice(p) === Math.min(...all.map(finalPrice)),
  },
  { label: "Category", render: (p) => p.category },
  { label: "File type", render: (p) => p.fileType ?? "N/A" },
  { label: "File size", render: (p) => p.fileSize },
  {
    label: "Rating",
    render: (p) => (
      <span className="flex items-center gap-2">
        <Stars rating={p.rating} size={13} /> {Number(p.rating).toFixed(1)}
      </span>
    ),
    isBest: (p, all) => p.rating > 0 && p.rating === Math.max(...all.map((x) => x.rating)),
  },
  { label: "Reviews", render: (p) => p.reviewCount },
  {
    label: "Total sales",
    render: (p) => p.totalSales ?? 0,
    isBest: (p, all) => (p.totalSales ?? 0) > 0 && (p.totalSales ?? 0) === Math.max(...all.map((x) => x.totalSales ?? 0)),
  },
  { label: "Seller", render: (p) => p.sellerName },
  { label: "Tags", render: (p) => (p.tags?.length ? p.tags.join(", ") : "N/A") },
  { label: "Last updated", render: (p) => formatDate(p.updatedAt ?? p.createdAt) },
];

type Result = { key: string; products: ProductDetail[] | null };

export default function CompareContent() {
  const { items, remove, clear } = useCompare();
  const key = items.map((i) => i._id).join(",");
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (!key) return;
    let cancelled = false;
    fetch(`${API_URL}/api/products/compare?ids=${key}`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Failed"))))
      .then((data: { products: ProductDetail[] }) => {
        if (!cancelled) setResult({ key, products: data.products });
      })
      .catch(() => {
        if (!cancelled) setResult({ key, products: null });
      });
    return () => {
      cancelled = true;
    };
  }, [key]);

  if (items.length === 0) {
    return (
      <div className="space-y-4">
        <EmptyState
          title="Nothing to compare yet"
          message="Tap the compare icon on up to 3 products, then come back here."
        />
        <div className="text-center">
          <Link href="/explore" className="btn-primary">Explore Products</Link>
        </div>
      </div>
    );
  }

  const loading = result?.key !== key;
  if (loading) return <PageLoader />;

  if (!result.products) {
    return <EmptyState title="Could not load products" message="Please try again in a moment." />;
  }

  const products = items
    .map((i) => result.products?.find((p) => p._id === i._id))
    .filter((p): p is ProductDetail => Boolean(p));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-soft">
          {products.length < 2
            ? "Add at least one more product to see a side by side comparison."
            : "The best value in each row is highlighted."}
        </p>
        <button onClick={clear} className="cursor-pointer text-sm font-semibold text-red-400 hover:underline">
          Clear all
        </button>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead>
            <tr>
              <th className="w-40 p-4 text-left text-xs font-semibold uppercase tracking-widest text-soft">Product</th>
              {products.map((p) => (
                <th key={p._id} className="min-w-[210px] p-4 text-left align-top">
                  <div className="relative">
                    <button
                      onClick={() => remove(p._id)}
                      aria-label={`Remove ${p.name}`}
                      className="absolute right-0 top-0 grid h-7 w-7 cursor-pointer place-items-center rounded-full border border-line bg-ink-900 text-soft hover:text-red-400"
                    >
                      <X size={14} />
                    </button>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.thumbnail} alt={p.name} className="aspect-[4/3] w-full rounded-xl object-cover" />
                    <p className="mt-3 line-clamp-2 font-display text-base font-semibold text-white">{p.name}</p>
                    <Link href={`/products/${p._id}`} className="btn-primary mt-3 !px-3 !py-1.5 text-xs">
                      View Details
                    </Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-line">
                <th className="p-4 text-left text-xs font-semibold uppercase tracking-widest text-soft">{row.label}</th>
                {products.map((p) => {
                  const best = products.length > 1 && row.isBest?.(p, products);
                  return (
                    <td
                      key={p._id}
                      className={`p-4 ${best ? "bg-lime-400/10 font-semibold text-lime-400" : "text-white"}`}
                    >
                      {row.render(p)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}