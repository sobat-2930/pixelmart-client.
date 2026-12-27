import { Suspense } from "react";
import type { Metadata } from "next";
import RegisterForm from "./RegisterForm";
import PageLoader from "@/components/shared/PageLoader";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <RegisterForm />
    </Suspense>
  );
}