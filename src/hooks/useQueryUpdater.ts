"use client";

import { useCallback, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { ExploreParams } from "@/lib/explore";

export function useQueryUpdater(current: ExploreParams) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const update = useCallback(
    (patch: Record<string, string | undefined>) => {
      const merged: Record<string, string | undefined> = {
        ...current,
        page: undefined,
        ...patch,
      };
      const qs = new URLSearchParams();
      for (const [k, v] of Object.entries(merged)) {
        if (v) qs.set(k, v);
      }
      const query = qs.toString();
      startTransition(() => {
        router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
      });
    },
    [current, pathname, router],
  );

  const clearAll = useCallback(() => {
    startTransition(() => {
      router.push(pathname, { scroll: false });
    });
  }, [pathname, router]);

  return { update, clearAll, isPending };
}