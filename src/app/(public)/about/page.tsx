import Link from "next/link";
import type { Metadata } from "next";
import { Palette, ShieldCheck, Users, Rocket, type LucideIcon } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/shared/Reveal";

export const metadata: Metadata = { title: "About" };

const values: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Palette, title: "Creator first", text: "Sellers keep 90% of every sale and get simple tools to publish, track and grow." },
  { icon: ShieldCheck, title: "Trust and safety", text: "Every product is reviewed by an admin before it goes live, and payments are verified on the server." },
  { icon: Users, title: "Community driven", text: "Only verified buyers can leave reviews, so ratings reflect real experience." },
  { icon: Rocket, title: "Built to move fast", text: "Instant downloads, clear file details and honest pricing help buyers ship sooner." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About PixelMart"
        title="A home for independent digital creators"
        subtitle="PixelMart connects makers of templates, UI kits, source code, graphics and e-books with people who need them."
      />

      <section className="section container-x">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="heading-lg">Our mission</h2>
            <p className="mt-4 leading-relaxed text-soft">
              Good digital work should be easy to find and fair to sell. We built PixelMart so creators can focus on
              making great assets while we handle discovery, secure payments and delivery.
            </p>
            <p className="mt-4 leading-relaxed text-soft">
              Buyers get transparent product information, verified reviews and instant, secure downloads. Sellers get a
              clear dashboard for sales and earnings, with a simple 10% platform commission.
            </p>
            <Link href="/explore" className="btn-primary mt-6">Explore Products</Link>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.07} className="h-full">
                <div className="card h-full p-6">
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand-500/15 text-brand-300">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-soft">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}