"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Check, Eye, X } from "lucide-react";
import Panel from "@/components/dashboard/Panel";
import StatusBadge from "@/components/dashboard/StatusBadge";
import ErrorState from "@/components/dashboard/ErrorState";
import Pager from "@/components/dashboard/Pager";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import ApplicationDetailsDialog from "./ApplicationDetailsDialog";
import ReasonDialog from "./ReasonDialog";
import { useAuthData } from "@/hooks/useAuthData";
import { authFetch } from "@/lib/auth-fetch";
import { formatDate } from "@/lib/format";
import { confirmDialog } from "@/lib/swal";
import type { AdminApplicationListResponse, AdminSellerApplication } from "@/types";

interface ApplicationsTableProps {
  query: string;
  onPage: (page: number) => void;
}

export default function ApplicationsTable({ query, onPage }: ApplicationsTableProps) {
  const { data, error, loading, refresh } = useAuthData<AdminApplicationListResponse>(
    `/api/admin/seller-applications?${query}`,
  );
  const [viewing, setViewing] = useState<AdminSellerApplication | null>(null);
  const [rejecting, setRejecting] = useState<AdminSellerApplication | null>(null);

  const approve = async (app: AdminSellerApplication) => {
    const ok = await confirmDialog({
      title: "Approve this application?",
      text: `${app.userName} will automatically become a Seller.`,
      confirmText: "Approve",
    });
    if (!ok) return;

    try {
      await authFetch(`/api/admin/seller-applications/${app._id}`, {
        method: "PATCH",
        body: JSON.stringify({ action: "approve" }),
      });
      toast.success("Application approved. The user is now a seller.");
      refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not approve application");
    }
  };

  if (loading) return <TableSkeleton />;
  if (error || !data) return <ErrorState message={error} onRetry={refresh} />;
  if (data.applications.length === 0) {
    return <EmptyState title="No applications" message="Seller applications will appear here." />;
  }

  return (
    <Panel title="Seller applications">
      <Table>
        <TableHeader>
          <TableRow className="border-line hover:bg-transparent">
            <TableHead className="text-soft">Applicant</TableHead>
            <TableHead className="text-soft">Store name</TableHead>
            <TableHead className="text-soft">Plans to sell</TableHead>
            <TableHead className="text-soft">Submitted</TableHead>
            <TableHead className="text-soft">Status</TableHead>
            <TableHead className="text-right text-soft">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.applications.map((a) => (
            <TableRow key={a._id} className="border-line">
              <TableCell>
                <p className="font-medium text-white">{a.userName}</p>
                <p className="text-xs text-soft">{a.userEmail}</p>
              </TableCell>
              <TableCell className="text-white">{a.storeName}</TableCell>
              <TableCell className="max-w-[200px] truncate text-soft">{a.productTypes}</TableCell>
              <TableCell className="whitespace-nowrap text-soft">{formatDate(a.createdAt)}</TableCell>
              <TableCell><StatusBadge status={a.status} /></TableCell>
              <TableCell>
                <div className="flex justify-end gap-2">
                  <button onClick={() => setViewing(a)} aria-label="Review application" className="btn-ghost !px-2.5 !py-1.5">
                    <Eye size={14} />
                  </button>
                  {a.status === "pending" && (
                    <>
                      <button onClick={() => approve(a)} aria-label="Approve" className="btn-ghost !px-2.5 !py-1.5 !text-lime-400">
                        <Check size={14} />
                      </button>
                      <button onClick={() => setRejecting(a)} aria-label="Reject" className="btn-ghost !px-2.5 !py-1.5 !text-red-400">
                        <X size={14} />
                      </button>
                    </>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Pager page={data.page} totalPages={data.totalPages} total={data.total} onPage={onPage} />

      {viewing && <ApplicationDetailsDialog application={viewing} onClose={() => setViewing(null)} />}
      {rejecting && (
        <ReasonDialog
          title="Reject application"
          description={`Tell ${rejecting.userName} why the application was not approved.`}
          confirmLabel="Reject application"
          onClose={() => setRejecting(null)}
          onConfirm={async (reason) => {
            await authFetch(`/api/admin/seller-applications/${rejecting._id}`, {
              method: "PATCH",
              body: JSON.stringify({ action: "reject", reason }),
            });
            toast.success("Application rejected");
            refresh();
          }}
        />
      )}
    </Panel>
  );
}