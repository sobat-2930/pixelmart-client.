import { Quote } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import EmptyState from "@/components/shared/EmptyState";
import Reveal from "@/components/shared/Reveal";
import Stars from "@/components/shared/Stars";
import type { Review } from "@/types";

export default function Reviews({ reviews = [] }: { reviews?: Review[] }) {
  return (
    <section className="section container-x">
      <SectionHeading
        eyebrow="Reviews"
        title="Loved by real buyers"
        subtitle="Verified feedback from customers who purchased and downloaded these products."
      />
      {reviews.length ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r, i) => (
            <Reveal key={r._id} delay={i * 0.07} className="h-full">
              <div className="card flex h-full flex-col gap-4 p-6">
                <Quote size={26} className="text-brand-500" />
                <Stars rating={r.rating} />
                <p className="line-clamp-5 flex-1 text-sm leading-relaxed text-muted">{r.comment}</p>
                <div className="border-t border-line pt-4">
                  <p className="font-display font-semibold text-white">{r.reviewerName}</p>
                  <p className="truncate text-xs text-lime-400">on {r.productName}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      ) : (
        <EmptyState title="No reviews yet" message="Verified buyer reviews will appear here." />
      )}
    </section>
  );
}