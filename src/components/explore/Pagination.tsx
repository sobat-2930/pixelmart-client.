import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { toQueryString, type ExploreParams } from "@/lib/explore";

interface PaginationProps {
  page: number;
  totalPages: number;
  params: ExploreParams;
}

function getPageList(page: number, total: number): (number | "...")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | "...")[] = [1];
  if (page > 3) pages.push("...");
  for (let p = Math.max(2, page - 1); p <= Math.min(total - 1, page + 1); p++) pages.push(p);
  if (page < total - 2) pages.push("...");
  pages.push(total);
  return pages;
}

export default function Pagination({ page, totalPages, params }: PaginationProps) {
  if (totalPages <= 1) return null;

  const href = (p: number) => `/explore?${toQueryString(params, { page: String(p) })}`;
  const base =
    "grid h-10 min-w-10 place-items-center rounded-xl border px-3 text-sm font-semibold transition";

  return (
    <nav aria-label="Pagination" className="mt-12 flex flex-wrap items-center justify-center gap-2">
      {page > 1 ? (
        <Link href={href(page - 1)} className={`${base} border-line text-white hover:border-brand-500`} aria-label="Previous page">
          <ChevronLeft size={16} />
        </Link>
      ) : (
        <span className={`${base} cursor-not-allowed border-line text-ink-600`}>
          <ChevronLeft size={16} />
        </span>
      )}

      {getPageList(page, totalPages).map((p, i) =>
        p === "..." ? (
          <span key={`dots-${i}`} className="px-1 text-soft">...</span>
        ) : (
          <Link
            key={p}
            href={href(p)}
            aria-current={p === page ? "page" : undefined}
            className={`${base} ${
              p === page
                ? "border-brand-500 bg-brand-500 text-white"
                : "border-line text-soft hover:border-brand-500 hover:text-white"
            }`}
          >
            {p}
          </Link>
        ),
      )}

      {page < totalPages ? (
        <Link href={href(page + 1)} className={`${base} border-line text-white hover:border-brand-500`} aria-label="Next page">
          <ChevronRight size={16} />
        </Link>
      ) : (
        <span className={`${base} cursor-not-allowed border-line text-ink-600`}>
          <ChevronRight size={16} />
        </span>
      )}
    </nav>
  );
}