"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import PageLoader from "@/components/shared/PageLoader";
import { authClient } from "@/lib/auth-client";
import { isRole } from "@/lib/dashboard-nav";

export default function DashboardIndexPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const role = isRole(user?.role as string | undefined) ? (user?.role as string) : "buyer";

  useEffect(() => {
    if (isPending || !user) return;
    router.replace(`/dashboard/${role}`);
  }, [isPending, user, role, router]);

  return <PageLoader />;
}