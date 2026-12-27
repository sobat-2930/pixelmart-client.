"use client";

import type { MouseEvent } from "react";
import { Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";

interface WishlistButtonProps {
  productId: string;
  variant?: "icon" | "labeled";
}

export default function WishlistButton({ productId, variant = "icon" }: WishlistButtonProps) {
  const { has, toggle } = useWishlist();
  const active = has(productId);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    void toggle(productId);
  };

  if (variant === "labeled") {
    return (
      <button type="button" onClick={handleClick} aria-pressed={active} className="btn-ghost">
        <Heart size={16} className={active ? "fill-pink-500 text-pink-500" : ""} />
        {active ? "Saved to wishlist" : "Add to wishlist"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-ink-950/80 text-white backdrop-blur transition hover:scale-110 hover:bg-ink-950"
    >
      <Heart size={16} className={active ? "fill-pink-500 text-pink-500" : ""} />
    </button>
  );
}