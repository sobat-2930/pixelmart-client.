import Link from "next/link";
import { Flame } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import EmptyState from "@/components/shared/EmptyState";
import Reveal from "@/components/shared/Reveal";
import Stars from "@/components/shared/Stars";
import type { Product } from "@/types";

export default function TrendingProducts({ products = [] }: { products?: Product[] }) {
  return (
    <section className="section border-y border-line bg-ink-900/60">
      <div className="container-x">
        <SectionHeading
          eyebrow="Trending now"
          title="Best-selling assets this season"
          subtitle="Ranked by total sales, so you always see what the community is buying."
        />
        {products.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {products.slice(0, 6).map((p, i) => {
              const finalPrice =
                p.discountPrice && p.discountPrice < p.price ? p.discountPrice : p.price;
              return (
                <Reveal key={p._id} delay={i * 0.05}>
                  <Link
                    href={`/products/${p._id}`}
                    className="card group flex items-center gap-4 p-4 transition hover:border-lime-400/60"
                  >
                    <span className="font-display text-3xl font-bold text-ink-600 transition group-hover:text-lime-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.thumbnail} alt={p.name} className="h-16 w-20 shrink-0 rounded-xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-display text-base font-semibold text-white">{p.name}</h3>
                      <p className="truncate text-xs text-muted">{p.category} &middot; by {p.sellerName}</p>
                      <div className="mt-1 flex items-center gap-2">
                        <Stars rating={p.rating} size={12} />
                        <span className="flex items-center gap-1 text-xs text-lime-400">
                          <Flame size={12} /> {p.totalSales ?? 0} sales
                        </span>
                      </div>
                    </div>
                    <span className="font-display text-lg font-bold text-white">${finalPrice}</span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <EmptyState title="No trending products yet" message="Sales data will shape this list." />
        )}
      </div>
    </section>
  );
}