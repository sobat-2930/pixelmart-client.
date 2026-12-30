"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Stars from "./Stars";
import WishlistButton from "./WishlistButton";
import CompareButton from "./CompareButton";
import type { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  const { _id, name, category, price, discountPrice, thumbnail, sellerName, rating = 0, fileType } = product;
  const hasDiscount = typeof discountPrice === "number" && discountPrice > 0 && discountPrice < price;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="card card-glow group flex h-full flex-col overflow-hidden transition-colors hover:border-brand-500/50"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-700">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thumbnail}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-ink-950/80 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand-300 backdrop-blur">
          {category}
        </span>
        {fileType && (
          <span className="absolute right-3 top-3 rounded-full bg-lime-400 px-2.5 py-1 text-[11px] font-bold uppercase text-ink-950">
            {fileType}
          </span>
        )}
        <div className="absolute bottom-3 left-3">
          <CompareButton item={{ _id, name, thumbnail }} />
        </div>
        <div className="absolute bottom-3 right-3">
          <WishlistButton productId={_id} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="line-clamp-1 font-display text-lg font-semibold text-white">{name}</h3>
        <p className="text-sm text-soft">
          by <span className="text-brand-300">{sellerName}</span>
        </p>

        <div className="flex items-center gap-2">
          <Stars rating={rating} />
          <span className="text-xs text-soft">{Number(rating).toFixed(1)}</span>
        </div>

        <div className="mt-auto flex items-end justify-between pt-2">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl font-bold text-white">
              ${hasDiscount ? discountPrice : price}
            </span>
            {hasDiscount && <span className="text-sm text-soft line-through">${price}</span>}
          </div>
          <Link
            href={`/products/${_id}`}
            className="btn-primary !px-3.5 !py-2 text-xs"
            aria-label={`View details of ${name}`}
          >
            View Details <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}