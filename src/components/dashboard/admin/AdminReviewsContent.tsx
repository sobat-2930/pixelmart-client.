"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";
import Panel from "@/components/dashboard/Panel";
import ErrorState from "@/components/dashboard/ErrorState";
import Pager from "@/components/dashboard/Pager";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import Stars from "@/components/shared/Stars";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import ReasonDialog from "./ReasonDialog";
import { useAuthData } from "@/hooks/useAuthData";
import { authFetch } from "@/lib/auth-fetch";
import { formatDate } from "@/lib/format";
import type { AdminReview, AdminReviewListResponse } from "@/types";

function ReviewsTable({ page, onPage }: { page: number; onPage: (page: number) => void }) {
  const { data, error, loading, refresh } = useAuthData<AdminReviewListResponse>(
    `/api/admin/reviews?page=${page}&limit=10`,
  );
  const [removing, setRemoving] = useState<AdminReview | null>(null);

  if (loading) return <TableSkeleton />;
  if (error || !data) return <ErrorState message={error} onRetry={refresh} />;
  if (data.reviews.length === 0) {
    return <EmptyState title="No reviews yet" message="Customer reviews will appear here for moderation." />;
  }

  return (
    <Panel title="Customer reviews">
      <Table>
        <TableHeader>
          <TableRow className="border-line hover:bg-transparent">
            <TableHead className="text-soft">Reviewer</TableHead>
            <TableHead className="text-soft">Product</TableHead>
            <TableHead className="text-soft">Rating</TableHead>
            <TableHead className="text-soft">Comment</TableHead>
            <TableHead className="text-soft">Date</TableHead>
            <TableHead className="text-right text-soft">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.reviews.map((r) => (
            <TableRow key={r._id} className="border-line">
              <TableCell className="font-medium text-white">{r.reviewerName}</TableCell>
              <TableCell className="max-w-[180px] truncate text-soft">{r.productName}</TableCell>
              <TableCell><Stars rating={r.rating} size={12} /></TableCell>
              <TableCell className="max-w-[280px] truncate text-soft" title={r.comment}>{r.comment}</TableCell>
              <TableCell className="whitespace-nowrap text-soft">{formatDate(r.createdAt)}</TableCell>
              <TableCell className="text-right">
                <button onClick={() => setRemoving(r)} className="btn-ghost !px-3 !py-1.5 text-xs !text-red-400">
                  <Trash2 size={14} /> Remove
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Pager page={data.page} totalPages={data.totalPages} total={data.total} onPage={onPage} />

      {removing && (
        <ReasonDialog
          title="Remove review"
          description={`Explain why the review by ${removing.reviewerName} violates the platform rules.`}
          confirmLabel="Remove review"
          onClose={() => setRemoving(null)}
          onConfirm={async (reason) => {
            await authFetch(`/api/admin/reviews/${removing._id}`, {
              method: "DELETE",
              body: JSON.stringify({ reason }),
            });
            toast.success("Review removed");
            refresh();
          }}
        />
      )}
    </Panel>
  );
}

export default function AdminReviewsContent() {
  const [page, setPage] = useState(1);
  return <ReviewsTable key={page} page={page} onPage={setPage} />;
}