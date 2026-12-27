"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { Clock, CheckCircle2, XCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import FormField from "@/components/auth/FormField";
import PageLoader from "@/components/shared/PageLoader";
import { authClient } from "@/lib/auth-client";
import { authFetch } from "@/lib/auth-fetch";
import type { Role, SellerApplication } from "@/types";

interface Errors {
  storeName?: string;
  storeDescription?: string;
  phone?: string;
  productTypes?: string;
  portfolioUrl?: string;
}

const isHttpUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

export default function BecomeSellerContent() {
  const { data: session } = authClient.useSession();
  const role = (session?.user?.role as Role | undefined) ?? "buyer";

  const [application, setApplication] = useState<SellerApplication | null | undefined>(undefined);
  const [reapply, setReapply] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  const [storeName, setStoreName] = useState("");
  const [storeDescription, setStoreDescription] = useState("");
  const [phone, setPhone] = useState("");
  const [productTypes, setProductTypes] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");

  useEffect(() => {
    if (role !== "buyer") return;
    let cancelled = false;
    authFetch<{ application: SellerApplication | null }>("/api/seller-applications/me")
      .then((data) => {
        if (!cancelled) setApplication(data.application);
      })
      .catch(() => {
        if (!cancelled) setApplication(null);
      });
    return () => {
      cancelled = true;
    };
  }, [role]);

  const validate = () => {
    const next: Errors = {};
    if (storeName.trim().length < 3) next.storeName = "Store name must be at least 3 characters";
    if (storeDescription.trim().length < 30) next.storeDescription = "Describe your store in at least 30 characters";
    if (!/^[0-9+\-\s]{7,15}$/.test(phone.trim())) next.phone = "Enter a valid phone number";
    if (!productTypes.trim()) next.productTypes = "Tell us what you plan to sell";
    if (portfolioUrl.trim() && !isHttpUrl(portfolioUrl.trim())) next.portfolioUrl = "Enter a valid link";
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
      const data = await authFetch<{ application: SellerApplication }>("/api/seller-applications", {
        method: "POST",
        body: JSON.stringify({
          storeName: storeName.trim(),
          storeDescription: storeDescription.trim(),
          phone: phone.trim(),
          productTypes: productTypes.trim(),
          portfolioUrl: portfolioUrl.trim() || undefined,
        }),
      });
      setApplication(data.application);
      setReapply(false);
      toast.success("Application submitted. We will review it soon.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not submit application");
    } finally {
      setSaving(false);
    }
  };

  if (role === "seller") {
    return (
      <div className="card mx-auto max-w-xl p-10 text-center">
        <CheckCircle2 size={40} className="mx-auto text-lime-400" />
        <h2 className="mt-4 font-display text-2xl font-bold text-white">You are already a seller</h2>
        <p className="mt-2 text-soft">Manage your products and earnings from your seller dashboard.</p>
        <Link href="/dashboard/seller" className="btn-lime mt-6">Open seller dashboard</Link>
      </div>
    );
  }

  if (role === "admin") {
    return (
      <div className="card mx-auto max-w-xl p-10 text-center">
        <h2 className="font-display text-2xl font-bold text-white">Admin accounts cannot apply</h2>
        <p className="mt-2 text-soft">Seller applications are reviewed from the admin dashboard.</p>
        <Link href="/dashboard/admin/sellers" className="btn-primary mt-6">Review applications</Link>
      </div>
    );
  }

  if (application === undefined) return <PageLoader />;

  if (application && !(application.status === "rejected" && reapply)) {
    const config = {
      pending: { icon: Clock, color: "text-amber-300 bg-amber-400/15", title: "Application pending", text: "Our team is reviewing your application. You will get seller access once it is approved." },
      approved: { icon: CheckCircle2, color: "text-lime-400 bg-lime-400/15", title: "Application approved", text: "Congratulations! Your account is now a seller account." },
      rejected: { icon: XCircle, color: "text-red-400 bg-red-500/15", title: "Application rejected", text: "Unfortunately your application was not approved this time." },
    }[application.status];
    const Icon = config.icon;

    return (
      <div className="card mx-auto max-w-xl p-10 text-center">
        <div className={`mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl ${config.color}`}>
          <Icon size={32} />
        </div>
        <h2 className="font-display text-2xl font-bold text-white">{config.title}</h2>
        <p className="mt-2 text-soft">{config.text}</p>
        <p className="mt-4 text-sm text-white">Store: {application.storeName}</p>
        {application.status === "rejected" && application.rejectionReason && (
          <p className="mt-3 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
            Reason: {application.rejectionReason}
          </p>
        )}
        {application.status === "approved" && (
          <Link href="/dashboard/seller" className="btn-lime mt-6">Open seller dashboard</Link>
        )}
        {application.status === "rejected" && (
          <button onClick={() => setReapply(true)} className="btn-primary mt-6">Apply again</button>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card mx-auto max-w-2xl space-y-5 p-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-white">Seller application</h2>
        <p className="mt-1 text-sm text-soft">Tell us about your store. An admin will review it.</p>
      </div>

      <FormField id="storeName" label="Store name" error={errors.storeName}>
        <Input id="storeName" value={storeName} onChange={(e) => setStoreName(e.target.value)} placeholder="Pixel Forge Studio" className="h-11 border-line bg-ink-900" />
      </FormField>

      <FormField id="storeDescription" label="Store description" error={errors.storeDescription}>
        <Textarea id="storeDescription" rows={5} value={storeDescription} onChange={(e) => setStoreDescription(e.target.value)} placeholder="What do you create and why should buyers trust your work?" className="border-line bg-ink-900" />
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="phone" label="Contact phone" error={errors.phone}>
          <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+8801XXXXXXXXX" className="h-11 border-line bg-ink-900" />
        </FormField>
        <FormField id="productTypes" label="What will you sell?" error={errors.productTypes}>
          <Input id="productTypes" value={productTypes} onChange={(e) => setProductTypes(e.target.value)} placeholder="UI kits, templates, e-books" className="h-11 border-line bg-ink-900" />
        </FormField>
      </div>

      <FormField id="portfolioUrl" label="Portfolio link (optional)" error={errors.portfolioUrl}>
        <Input id="portfolioUrl" value={portfolioUrl} onChange={(e) => setPortfolioUrl(e.target.value)} placeholder="https://behance.net/yourname" className="h-11 border-line bg-ink-900" />
      </FormField>

      <button type="submit" disabled={saving} className="btn-primary w-full !py-3">
        {saving ? "Submitting..." : "Submit application"}
      </button>
    </form>
  );
}