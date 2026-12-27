"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { authFetch } from "@/lib/auth-fetch";
import { formatDateTime } from "@/lib/format";
import type { AdminUser, Role } from "@/types";

export function UserDetailsDialog({ user, onClose }: { user: AdminUser; onClose: () => void }) {
  const rows = [
    { label: "Email", value: user.email },
    { label: "Role", value: user.role },
    { label: "Phone", value: user.phone || "N/A" },
    { label: "Registered", value: formatDateTime(user.createdAt) },
  ];

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="border-line bg-ink-900 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-xl text-white">User details</DialogTitle>
          <DialogDescription className="text-soft">Account information for {user.name}</DialogDescription>
        </DialogHeader>

        <div className="flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={
              user.image ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=7c5cff&color=fff`
            }
            alt={user.name}
            className="h-16 w-16 rounded-2xl border-2 border-brand-500/40 object-cover"
          />
          <div>
            <p className="font-display text-lg font-bold text-white">{user.name}</p>
            <StatusBadge status={user.status} />
          </div>
        </div>

        <dl className="grid gap-2 sm:grid-cols-2">
          {rows.map((r) => (
            <div key={r.label} className="rounded-xl border border-line bg-ink-800/60 p-3">
              <dt className="text-xs text-soft">{r.label}</dt>
              <dd className="mt-1 break-all text-sm font-medium capitalize text-white">{r.value}</dd>
            </div>
          ))}
        </dl>

        {user.bio && (
          <p className="rounded-xl border border-line bg-ink-800/60 p-3 text-sm text-soft">{user.bio}</p>
        )}
      </DialogContent>
    </Dialog>
  );
}

interface ChangeRoleDialogProps {
  user: AdminUser;
  onClose: () => void;
  onSaved: () => void;
}

export function ChangeRoleDialog({ user, onClose, onSaved }: ChangeRoleDialogProps) {
  const [role, setRole] = useState<Role>(user.role);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (role === user.role) {
      onClose();
      return;
    }
    setSaving(true);
    try {
      await authFetch(`/api/admin/users/${user._id}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role }),
      });
      toast.success(`${user.name} is now ${role}`);
      onSaved();
      onClose();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not change role");
      setSaving(false);
    }
  };

  return (
    <Dialog open onOpenChange={(open) => !open && !saving && onClose()}>
      <DialogContent className="border-line bg-ink-900 sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="font-display text-xl text-white">Change role</DialogTitle>
          <DialogDescription className="text-soft">Select a new role for {user.name}.</DialogDescription>
        </DialogHeader>

        <Select value={role} onValueChange={(v) => setRole(v as Role)}>
          <SelectTrigger aria-label="Role" className="h-11 w-full border-line bg-ink-950">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="buyer">Buyer</SelectItem>
            <SelectItem value="seller">Seller</SelectItem>
            <SelectItem value="admin">Admin</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex gap-3">
          <button onClick={onClose} disabled={saving} className="btn-ghost flex-1">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="btn-primary flex-1">
            {saving ? "Saving..." : "Save role"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}