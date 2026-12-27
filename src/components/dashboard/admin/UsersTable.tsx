"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Ban, Eye, ShieldCheck, UserCog } from "lucide-react";
import Panel from "@/components/dashboard/Panel";
import StatusBadge from "@/components/dashboard/StatusBadge";
import ErrorState from "@/components/dashboard/ErrorState";
import Pager from "@/components/dashboard/Pager";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChangeRoleDialog, UserDetailsDialog } from "./UserDialogs";
import { useAuthData } from "@/hooks/useAuthData";
import { authClient } from "@/lib/auth-client";
import { authFetch } from "@/lib/auth-fetch";
import { formatDate } from "@/lib/format";
import { confirmDialog } from "@/lib/swal";
import type { AdminUser, AdminUserListResponse } from "@/types";

interface UsersTableProps {
  query: string;
  onPage: (page: number) => void;
}

export default function UsersTable({ query, onPage }: UsersTableProps) {
  const { data, error, loading, refresh } = useAuthData<AdminUserListResponse>(`/api/admin/users?${query}`);
  const { data: session } = authClient.useSession();
  const myId = session?.user?.id;
  const [viewing, setViewing] = useState<AdminUser | null>(null);
  const [roleTarget, setRoleTarget] = useState<AdminUser | null>(null);

  const toggleStatus = async (user: AdminUser) => {
    const blocking = user.status === "active";
    const ok = await confirmDialog({
      title: blocking ? "Block this user?" : "Unblock this user?",
      text: blocking
        ? "They will lose access to purchasing, selling, uploading and every protected dashboard feature."
        : "They will regain access to their account.",
      confirmText: blocking ? "Block" : "Unblock",
      danger: blocking,
    });
    if (!ok) return;

    try {
      await authFetch(`/api/admin/users/${user._id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: blocking ? "blocked" : "active" }),
      });
      toast.success(blocking ? "User blocked" : "User unblocked");
      refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update status");
    }
  };

  if (loading) return <TableSkeleton />;
  if (error || !data) return <ErrorState message={error} onRetry={refresh} />;
  if (data.users.length === 0) {
    return <EmptyState title="No users found" message="Try changing the search or filters." />;
  }

  return (
    <Panel title="Registered users">
      <Table>
        <TableHeader>
          <TableRow className="border-line hover:bg-transparent">
            <TableHead className="text-soft">Name</TableHead>
            <TableHead className="text-soft">Email</TableHead>
            <TableHead className="text-soft">Role</TableHead>
            <TableHead className="text-soft">Account status</TableHead>
            <TableHead className="text-soft">Registered</TableHead>
            <TableHead className="text-right text-soft">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.users.map((u) => {
            const locked = u._id === myId || Boolean(u.isProtected);
            const lockedHint = u._id === myId ? "You cannot change your own account" : "The only active admin is protected";
            return (
              <TableRow key={u._id} className="border-line">
                <TableCell>
                  <div className="flex min-w-[160px] items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        u.image ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=7c5cff&color=fff`
                      }
                      alt={u.name}
                      className="h-9 w-9 shrink-0 rounded-lg object-cover"
                    />
                    <span className="font-medium text-white">{u.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-soft">{u.email}</TableCell>
                <TableCell>
                  <span className="rounded-full bg-brand-500/15 px-2.5 py-1 text-xs font-semibold capitalize text-brand-300">
                    {u.role}
                  </span>
                </TableCell>
                <TableCell><StatusBadge status={u.status} /></TableCell>
                <TableCell className="whitespace-nowrap text-soft">{formatDate(u.createdAt)}</TableCell>
                <TableCell>
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setViewing(u)} aria-label="View details" className="btn-ghost !px-2.5 !py-1.5">
                      <Eye size={14} />
                    </button>
                    <button
                      onClick={() => setRoleTarget(u)}
                      disabled={locked}
                      title={locked ? lockedHint : "Change role"}
                      aria-label="Change role"
                      className="btn-ghost !px-2.5 !py-1.5"
                    >
                      <UserCog size={14} />
                    </button>
                    <button
                      onClick={() => toggleStatus(u)}
                      disabled={locked}
                      title={locked ? lockedHint : u.status === "active" ? "Block user" : "Unblock user"}
                      aria-label={u.status === "active" ? "Block user" : "Unblock user"}
                      className={`btn-ghost !px-2.5 !py-1.5 ${u.status === "active" ? "!text-red-400" : "!text-lime-400"}`}
                    >
                      {u.status === "active" ? <Ban size={14} /> : <ShieldCheck size={14} />}
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      <Pager page={data.page} totalPages={data.totalPages} total={data.total} onPage={onPage} />

      {viewing && <UserDetailsDialog user={viewing} onClose={() => setViewing(null)} />}
      {roleTarget && <ChangeRoleDialog user={roleTarget} onClose={() => setRoleTarget(null)} onSaved={refresh} />}
    </Panel>
  );
}