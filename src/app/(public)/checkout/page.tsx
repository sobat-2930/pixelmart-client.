import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import RequireAuth from "@/components/shared/RequireAuth";
import CheckoutContent from "@/components/checkout/CheckoutContent";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <>
      <PageHero eyebrow="Secure checkout" title="Checkout" subtitle="Confirm your order and complete the payment." />
      <div className="container-x py-12">
        <RequireAuth roles={["buyer"]}>
          <CheckoutContent />
        </RequireAuth>
      </div>
    </>
  );
}