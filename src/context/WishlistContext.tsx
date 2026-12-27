"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { authFetch } from "@/lib/auth-fetch";
import type { Role } from "@/types";

interface WishlistContextValue {
  ids: string[];
  ready: boolean;
  count: number;
  has: (productId: string) => boolean;
  toggle: (productId: string) => Promise<void>;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);
const NONE: string[] = [];

export function WishlistProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session } = authClient.useSession();
  const userId = session?.user?.id;
  const role = (session?.user?.role as Role | undefined) ?? "buyer";
  const isBuyer = Boolean(userId) && role === "buyer";

  const [state, setState] = useState<{ userId: string; ids: string[] } | null>(null);
  const ready = isBuyer && state !== null && state.userId === userId;
  const ids = ready && state ? state.ids : NONE;

  useEffect(() => {
    if (!isBuyer || !userId) return;
    let cancelled = false;
    authFetch<{ ids: string[] }>("/api/wishlist/ids")
      .then((data) => {
        if (!cancelled) setState({ userId, ids: data.ids });
      })
      .catch(() => {
        if (!cancelled) setState({ userId, ids: [] });
      });
    return () => {
      cancelled = true;
    };
  }, [isBuyer, userId]);

  const toggle = useCallback(
    async (productId: string) => {
      if (!userId) {
        toast("Please login to save products");
        router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
        return;
      }
      if (role !== "buyer") {
        toast.error("Only buyer accounts can use the wishlist");
        return;
      }

      const adding = !ids.includes(productId);
      const previous = ids;
      setState({
        userId,
        ids: adding ? [...ids, productId] : ids.filter((id) => id !== productId),
      });

      try {
        await authFetch(`/api/wishlist/${productId}`, { method: adding ? "POST" : "DELETE" });
        toast.success(adding ? "Saved to wishlist" : "Removed from wishlist");
      } catch (error) {
        setState({ userId, ids: previous });
        toast.error(error instanceof Error ? error.message : "Could not update wishlist");
      }
    },
    [userId, role, ids, pathname, router],
  );

  const has = useCallback((productId: string) => ids.includes(productId), [ids]);

  const value = useMemo(
    () => ({ ids, ready, count: ids.length, has, toggle }),
    [ids, ready, has, toggle],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used inside WishlistProvider");
  return ctx;
}