"use client";

import Link from "next/link";
import { ArrowRight, ShoppingBag, Trash2 } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import OrderSummary from "@/components/cart/OrderSummary";
import { useCart } from "@/context/CartContext";
import { money, unitPrice } from "@/lib/cart";

export default function CartPage() {
  const { items, remove, clear } = useCart();

  return (
    <>
      <PageHero eyebrow="Your cart" title="Shopping Cart" subtitle="Review your items before checkout." />
      <div className="container-x py-12">
        {items.length === 0 ? (
          <div className="card mx-auto flex max-w-lg flex-col items-center gap-4 px-6 py-16 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-500/10 text-brand-300">
              <ShoppingBag size={30} />
            </div>
            <h2 className="font-display text-2xl font-semibold text-white">Your cart is empty</h2>
            <p className="text-sm text-soft">Browse the marketplace and add products you like.</p>
            <Link href="/explore" className="btn-primary">Explore Products</Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
            <div className="space-y-4">
              {items.map((item) => (
                <article key={item.productId} className="card flex items-center gap-4 p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.thumbnail}
                    alt={item.name}
                    className="h-20 w-28 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/products/${item.productId}`}
                      className="line-clamp-1 font-display text-lg font-semibold text-white hover:text-lime-400"
                    >
                      {item.name}
                    </Link>
                    <p className="text-sm text-soft">by {item.sellerName}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-lg font-bold text-white">{money(unitPrice(item))}</p>
                    {unitPrice(item) < item.price && (
                      <p className="text-xs text-soft line-through">{money(item.price)}</p>
                    )}
                  </div>
                  <button
                    onClick={() => remove(item.productId)}
                    aria-label={`Remove ${item.name}`}
                    className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-xl border border-line text-red-400 transition hover:bg-red-500/10"
                  >
                    <Trash2 size={16} />
                  </button>
                </article>
              ))}
              <button onClick={clear} className="cursor-pointer text-sm font-semibold text-red-400 hover:underline">
                Clear cart
              </button>
            </div>

            <OrderSummary items={items}>
              <Link href="/checkout" className="btn-lime w-full !py-3">
                Proceed to Checkout <ArrowRight size={16} />
              </Link>
            </OrderSummary>
          </div>
        )}
      </div>
    </>
  );
}