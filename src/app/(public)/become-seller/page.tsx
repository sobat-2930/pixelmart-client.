import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import RequireAuth from "@/components/shared/RequireAuth";
import BecomeSellerContent from "@/components/seller/BecomeSellerContent";

export const metadata: Metadata = { title: "Become a Seller" };

export default function BecomeSellerPage() {
  return (
    <>
      <PageHero
        eyebrow="Sell on PixelMart"
        title="Become a Seller"
        subtitle="Publish your digital products and keep 90% of every sale."
      />
      <div className="container-x py-12">
        <RequireAuth>
          <BecomeSellerContent />
        </RequireAuth>
      </div>
    </>
  );
}