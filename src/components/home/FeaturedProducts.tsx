import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import ProductCard from "@/components/shared/ProductCard";
import EmptyState from "@/components/shared/EmptyState";
import Reveal from "@/components/shared/Reveal";
import type { Product } from "@/types";

export default function FeaturedProducts({ products = [] }: { products?: Product[] }) {
  return (
    <section className="section container-x">
      <SectionHeading
        eyebrow="Featured"
        title="Handpicked products worth your attention"
        subtitle="Approved by our team and loved by buyers. Fresh work from top creators."
      />
      {products.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p._id} delay={i * 0.05} className="h-full">
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      ) : (
        <EmptyState title="No featured products yet" message="Approved products will appear here." />
      )}
      <div className="mt-10 text-center">
        <Link href="/explore" className="btn-ghost">
          View all products <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}