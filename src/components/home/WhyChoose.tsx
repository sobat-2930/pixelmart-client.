import { ShieldCheck, Download, Wrench, Eye, type LucideIcon } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";

const items: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ShieldCheck, title: "Secure purchases", text: "Payments are initiated and verified on our server. Your card details never touch our database." },
  { icon: Download, title: "Instant downloads", text: "Pay once and get your files right away from your buyer dashboard, any time you need them." },
  { icon: Wrench, title: "Creator-friendly tools", text: "Upload products, track sales and see earnings with a clean seller dashboard and a fair 90% payout." },
  { icon: Eye, title: "Transparent info", text: "File type, file size, update history and verified reviews are visible before you buy." },
];

export default function WhyChoose() {
  return (
    <section className="section border-y border-line bg-ink-900/60">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why PixelMart"
          title="A marketplace built on trust"
          subtitle="Everything you need to buy and sell digital products with confidence."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.07} className="h-full">
              <div className="card h-full p-6 transition hover:border-brand-500/60">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-brand-500/15 text-brand-300">
                  <Icon size={24} />
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}