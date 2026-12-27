import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/shared/Reveal";

export default function SellerCTA() {
  return (
    <section className="section container-x">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-brand-500/40 bg-gradient-to-br from-brand-600 via-brand-500 to-brand-400 p-10 sm:p-14">
          <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-lime-400/30 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Turn your creative work into recurring income.
            </h2>
            <p className="mt-4 text-white/80">
              Apply to become a seller, publish your products after admin approval and keep 90% of every sale.
            </p>
            <Link href="/become-seller" className="btn-lime mt-8">
              Become a Seller <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}