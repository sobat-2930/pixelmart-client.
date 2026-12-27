import { ChevronLeft, ChevronRight } from "lucide-react";

interface PagerProps {
  page: number;
  totalPages: number;
  total: number;
  onPage: (page: number) => void;
}

export default function Pager({ page, totalPages, total, onPage }: PagerProps) {
  if (totalPages <= 1) return null;
  const base =
    "grid h-10 w-10 cursor-pointer place-items-center rounded-xl border border-line text-white transition hover:border-brand-500 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-soft">
        Page <span className="font-semibold text-white">{page}</span> of{" "}
        <span className="font-semibold text-white">{totalPages}</span> &middot; {total} total
      </p>
      <div className="flex gap-2">
        <button className={base} disabled={page <= 1} onClick={() => onPage(page - 1)} aria-label="Previous page">
          <ChevronLeft size={16} />
        </button>
        <button className={base} disabled={page >= totalPages} onClick={() => onPage(page + 1)} aria-label="Next page">
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}