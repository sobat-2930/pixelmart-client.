import { Search, ShoppingCart, Download, type LucideIcon } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";

const steps: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Search, title: "Discover", text: "Search or filter by category, price, rating and file type to find the right asset." },
  { icon: ShoppingCart, title: "Purchase", text: "Add to cart, review the order summary and pay securely through Stripe." },
  { icon: Download, title: "Download", text: "Access your files instantly from your dashboard and leave a review." },
];

export default function HowItWorks() {
  return (
    <section className="section border-y border-line bg-ink-900/60">
      <div className="container-x">
        <SectionHeading eyebrow="How it works" title="From idea to download in three steps" />
        <div className="relative grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1} className="h-full">
              <div className="card relative h-full p-8 text-center">
                <span className="absolute right-5 top-4 font-display text-5xl font-bold text-ink-700">
                  {i + 1}
                </span>
                <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-lime-400 text-ink-950">
                  <Icon size={26} />
                </div>
                <h3 className="mb-2 font-display text-xl font-semibold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}