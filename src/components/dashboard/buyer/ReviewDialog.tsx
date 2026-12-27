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
import StarPicker from "@/components/dashboard/StarPicker";
import { authFetch } from "@/lib/auth-fetch";

export interface ReviewTarget {
  productId: string;
  productName: string;
  review?: { _id: string; rating: number; comment: string };
}

interface ReviewDialogProps {
  target: ReviewTarget;
  onClose: () => void;
  onSaved: () => void;
}

export default function ReviewDialog({ target, onClose, onSaved }: ReviewDialogProps) {
  const [rating, setRating] = useState(target.review?.rating ?? 5);
  const [comment, setComment] = useState(target.review?.comment ?? "");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (comment.trim().length < 10) {
      toast.error("Please write at least 10 characters");
      return;
    }
    setSaving(true);
    try {
      if (target.review) {
        await authFetch(`/api/reviews/${target.review._id}`, {
          method: "PATCH",
          body: JSON.stringify({ rating, comment: comment.trim() }),
        });
        toast.success("Review updated");
      } else {
        await authFetch("/api/reviews", {
          method: "POST",
          body: JSON.stringify({ productId: target.productId, rating, comment: comment.trim() }),
        });
        toast.success("Review submitted");
      }
      onSaved();
      onClose();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save review");
      setSaving(false);
    }
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="border-line bg-ink-900 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-xl text-white">
            {target.review ? "Update review" : "Write a review"}
          </DialogTitle>
          <DialogDescription className="text-soft">{target.productName}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <StarPicker value={rating} onChange={setRating} />
          <Textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={5}
            placeholder="Share your experience with this product"
            className="border-line bg-ink-950"
          />
          <button type="submit" disabled={saving} className="btn-primary w-full">
            {saving ? "Saving..." : target.review ? "Update review" : "Submit review"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}