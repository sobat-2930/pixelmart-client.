import Link from "next/link";
import SectionHeading from "@/components/shared/SectionHeading";
import EmptyState from "@/components/shared/EmptyState";
import Reveal from "@/components/shared/Reveal";
import type { Creator } from "@/types";

export default function FeaturedCreators({ creators = [] }: { creators?: Creator[] }) {
  return (
    <section className="section container-x">
      <SectionHeading
        eyebrow="Creators"
        title="Meet the makers behind the pixels"
        subtitle="Independent sellers publishing quality work on PixelMart."
      />
      {creators.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {creators.map((c, i) => (
            <Reveal key={c._id} delay={i * 0.07} className="h-full">
              <Link
                href={`/sellers/${c._id}`}
                className="card flex h-full flex-col items-center gap-3 p-6 text-center transition hover:-translate-y-1 hover:border-brand-500/60"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    c.image ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(c.name)}&background=7c5cff&color=fff`
                  }
                  alt={c.name}
                  className="h-20 w-20 rounded-2xl border-2 border-brand-500/40 object-cover"
                />
                <h3 className="font-display text-lg font-semibold text-white">{c.name}</h3>
                <span className="rounded-full bg-lime-400/10 px-3 py-1 text-xs font-semibold text-lime-400">
                  {c.productCount} published products
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      ) : (
        <EmptyState title="No creators yet" message="Approved sellers will be featured here." />
      )}
    </section>
  );
}