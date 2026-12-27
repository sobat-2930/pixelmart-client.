"use client";

import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import FormField from "@/components/auth/FormField";
import Panel from "@/components/dashboard/Panel";
import { authFetch } from "@/lib/auth-fetch";
import type { CouponType } from "@/types";

type Errors = Partial<Record<"code" | "value" | "minOrder" | "usageLimit" | "expiresAt", string>>;

const inputClass = "h-11 border-line bg-ink-900";

export default function CouponForm({ onCreated }: { onCreated: () => void }) {
  const [code, setCode] = useState("");
  const [type, setType] = useState<CouponType>("percent");
  const [value, setValue] = useState("");
  const [minOrder, setMinOrder] = useState("0");
  const [usageLimit, setUsageLimit] = useState("100");
  const [expiresAt, setExpiresAt] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);

  const validate = () => {
    const next: Errors = {};
    const amount = Number(value);
    const normalized = code.trim().toUpperCase();

    if (!/^[A-Z0-9]{3,20}$/.test(normalized)) next.code = "Use 3 to 20 letters or numbers";
    if (!value || Number.isNaN(amount) || amount <= 0) next.value = "Enter a valid discount value";
    else if (type === "percent" && amount > 90) next.value = "Percentage cannot be more than 90";
    if (minOrder === "" || Number(minOrder) < 0) next.minOrder = "Enter 0 or more";
    if (!Number.isInteger(Number(usageLimit)) || Number(usageLimit) < 1) next.usageLimit = "Enter a whole number, 1 or more";
    if (!expiresAt) next.expiresAt = "Select an expiry date";
    else if (new Date(`${expiresAt}T23:59:59`) <= new Date()) next.expiresAt = "Expiry date must be in the future";

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fix the highlighted fields");
      return;
    }
    setSaving(true);
    try {
      await authFetch("/api/admin/coupons", {
        method: "POST",
        body: JSON.stringify({
          code: code.trim().toUpperCase(),
          type,
          value: Number(value),
          minOrder: Number(minOrder),
          usageLimit: Number(usageLimit),
          expiresAt,
        }),
      });
      toast.success("Coupon created");
      setCode("");
      setValue("");
      setMinOrder("0");
      setUsageLimit("100");
      setExpiresAt("");
      setErrors({});
      onCreated();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not create coupon");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Panel title="Create a coupon">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <FormField id="coupon-code" label="Code" error={errors.code}>
            <Input
              id="coupon-code"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="WELCOME20"
              className={`${inputClass} uppercase`}
            />
          </FormField>

          <FormField id="coupon-type" label="Discount type">
            <Select value={type} onValueChange={(v) => setType(v as CouponType)}>
              <SelectTrigger id="coupon-type" className="h-11 w-full border-line bg-ink-900">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="percent">Percentage (%)</SelectItem>
                <SelectItem value="fixed">Fixed amount ($)</SelectItem>
              </SelectContent>
            </Select>
          </FormField>

          <FormField id="coupon-value" label={type === "percent" ? "Percent off" : "Amount off ($)"} error={errors.value}>
            <Input id="coupon-value" type="number" min={0} value={value} onChange={(e) => setValue(e.target.value)} className={inputClass} />
          </FormField>

          <FormField id="coupon-min" label="Minimum order ($)" error={errors.minOrder}>
            <Input id="coupon-min" type="number" min={0} value={minOrder} onChange={(e) => setMinOrder(e.target.value)} className={inputClass} />
          </FormField>

          <FormField id="coupon-limit" label="Usage limit" error={errors.usageLimit}>
            <Input id="coupon-limit" type="number" min={1} value={usageLimit} onChange={(e) => setUsageLimit(e.target.value)} className={inputClass} />
          </FormField>

          <FormField id="coupon-expiry" label="Expiry date" error={errors.expiresAt}>
            <Input id="coupon-expiry" type="date" value={expiresAt} onChange={(e) => setExpiresAt(e.target.value)} className={inputClass} />
          </FormField>
        </div>

        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? "Creating..." : "Create coupon"}
        </button>
      </form>
    </Panel>
  );
}