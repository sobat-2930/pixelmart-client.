"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { ShoppingCart, Zap, Check } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useCart, type CartItem } from "@/context/CartContext";
import type { Role } from "@/types";

export default function PurchaseActions({ item }: { item: CartItem }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const { add, has } = useCart();

  const user = session?.user;
  const role = (user?.role as Role | undefined) ?? "buyer";
  const inCart = has(item.productId);

  const goToLogin = () => {
    toast("Please login to purchase this product");
    router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
  };

  const canPurchase = () => {
    if (!user) {
      goToLogin();
      return false;
    }
    if (role !== "buyer") {
      toast.error("Only buyer accounts can purchase products");
      return false;
    }
    return true;
  };

  const handleAdd = () => {
    if (!canPurchase()) return;
    add(item);
    toast.success("Added to cart");
  };

  const handleBuyNow = () => {
    if (!canPurchase()) return;
    add(item);
    router.push("/checkout");
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <button onClick={handleBuyNow} disabled={isPending} className="btn-lime flex-1 !py-3">
        <Zap size={16} /> Buy Now
      </button>
      {inCart ? (
        <Link href="/cart" className="btn-ghost flex-1 !py-3">
          <Check size={16} /> In Cart - View Cart
        </Link>
      ) : (
        <button onClick={handleAdd} disabled={isPending} className="btn-ghost flex-1 !py-3">
          <ShoppingCart size={16} /> Add to Cart
        </button>
      )}
    </div>
  );
}