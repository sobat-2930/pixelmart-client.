"use client";

import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

interface ReasonDialogProps {
  title: string;
  description: string;
  confirmLabel: string;
  minLength?: number;
  onConfirm: (reason: string) => Promise<void>;
  onClose: () => void;
}

export default function ReasonDialog({
  title,
  description,
  confirmLabel,
  minLength = 10,
  onConfirm,
  onClose,
}: ReasonDialogProps) {
  const [reason, setReason] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (reason.trim().length < minLength) {
      toast.error(`Please write at least ${minLength} characters`);
      return;
    }
    setSaving(true);
    try {
      await onConfirm(reason.trim());
      onClose();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Action failed");
      setSaving(false);
    }
  };

  return (
    <Dialog open onOpenChange={(open) => !open && !saving && onClose()}>
      <DialogContent className="border-line bg-ink-900 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-xl text-white">{title}</DialogTitle>
          <DialogDescription className="text-soft">{description}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={4}
            placeholder="Write the reason"
            aria-label="Reason"
            className="border-line bg-ink-950"
          />
          <div className="flex gap-3">
            <button type="button" onClick={onClose} disabled={saving} className="btn-ghost flex-1">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary flex-1">
              {saving ? "Saving..." : confirmLabel}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}