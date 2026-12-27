import { Suspense } from "react";
import type { Metadata } from "next";
import RequireAuth from "@/components/shared/RequireAuth";
import PaymentSuccess from "@/components/checkout/PaymentSuccess";
import PageLoader from "@/components/shared/PageLoader";

export const metadata: Metadata = { title: "Payment Successful" };

export default function PaymentSuccessPage() {
  return (
    <RequireAuth>
      <Suspense fallback={<PageLoader />}>
        <PaymentSuccess />
      </Suspense>
    </RequireAuth>
  );
}