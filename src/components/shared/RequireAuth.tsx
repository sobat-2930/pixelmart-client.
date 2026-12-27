"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import PageLoader from "./PageLoader";
import type { Role } from "@/types";

interface RequireAuthProps {
  children: ReactNode;
  roles?: Role[];
}

export default function RequireAuth({ children, roles }: RequireAuthProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const role = (user?.role as Role | undefined) ?? "buyer";
  const allowed = !roles || roles.includes(role);
  const blocked = user?.status === "blocked";

  useEffect(() => {
    if (isPending) return;
    if (!user) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    } else if (blocked || !allowed) {
      router.replace("/unauthorized");
    }
  }, [isPending, user, allowed, blocked, pathname, router]);

  if (isPending || !user || !allowed || blocked) return <PageLoader />;
  return <>{children}</>;
}