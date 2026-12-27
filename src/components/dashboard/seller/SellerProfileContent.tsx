"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import Panel from "@/components/dashboard/Panel";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import ProfileContent from "@/components/profile/ProfileContent";
import ProductCard from "@/components/shared/ProductCard";
import EmptyState from "@/components/shared/EmptyState";
import { useAuthData } from "@/hooks/useAuthData";
import { authClient } from "@/lib/auth-client";
import type { SellerProfileResponse } from "@/types";

export default function SellerProfileContent() {
  const { data: session } = authClient.useSession();
  const { data, loading } = useAuthData<SellerProfileResponse>("/api/seller/profile");

  return (
    <div className="space-y-8">
      <ProfileContent />

      <Panel
        title="Your public profile"
        action={
          session?.user && (
            <Link
              href={`/sellers/${session.user.id}`}
              target="_blank"
              className="flex items-center gap-1 text-sm font-semibold text-lime-400 hover:underline"
            >
              View public page <ExternalLink size={14} />
            </Link>
          )
        }
      >
        <p className="mb-5 text-sm text-soft">
          Buyers see your name, photo, bio and approved products on your public profile.
        </p>

        {loading ? (
          <TableSkeleton rows={3} />
        ) : data && data.products.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {data.products.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        ) : (
          <EmptyState title="No approved listings yet" message="Approved products will be listed on your public profile." />
        )}
      </Panel>
    </div>
  );
}