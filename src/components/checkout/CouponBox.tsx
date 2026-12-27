"use client";

import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { Ticket, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { authFetch } from "@/lib/auth-fetch";
import { money } from "@/lib/cart";
import type { AppliedCoupon } from "@/types";

interface CouponBoxProps {
  productIds: string[];
  applied: AppliedCoupon | null;
  onChange: (coupon: AppliedCoupon | null) => void;
}

export default function CouponBox({ productIds, applied, onChange }: CouponBoxProps) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleApply = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = code.trim().toUpperCase();
    if (!value) {
      toast.error("Enter a coupon code");
      return;
    }
    setLoading(true);
    try {
      const data = await authFetch<{ coupon: AppliedCoupon }>("/api/coupons/validate", {
        method: "POST",
        body: JSON.stringify({ code: value, productIds }),
      });
      onChange(data.coupon);
      setCode("");
      toast.success(`Coupon ${data.coupon.code} applied`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Invalid coupon");
    } finally {
      setLoading(false);
    }
  };

  if (applied) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-xl border border-lime-400/40 bg-lime-400/10 p-4">
        <div className="flex items-center gap-3">
          <Ticket size={20} className="text-lime-400" />
          <div>
            <p className="text-sm font-semibold text-white">{applied.code} applied</p>
            <p className="text-xs text-lime-400">You save {money(applied.discountAmount)}</p>
          </div>
        </div>
        <button
          onClick={() => onChange(null)}
          aria-label="Remove coupon"
          className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-line text-soft hover:text-red-400"
        >
          <X size={16} />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleApply} className="flex gap-2">
      <Input
        value={code}
        onChange={(e) => setCode(e.target.value.toUpperCase())}
        placeholder="Have a coupon code?"
        aria-label="Coupon code"
        className="h-11 border-line bg-ink-900 uppercase"
      />
      <button type="submit" disabled={loading} className="btn-ghost shrink-0">
        {loading ? "Checking..." : "Apply"}
      </button>
    </form>
  );
}