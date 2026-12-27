import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = { title: "Contact" };

const info = [
  { icon: MapPin, label: "Address", value: "Chattogram, Bangladesh" },
  { icon: Mail, label: "Email", value: "support@pixelmart.com" },
  { icon: Phone, label: "Phone", value: "+880 1700-000000" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="We would love to hear from you" subtitle="Questions about an order, a product or becoming a seller? Send us a message." />
      <section className="section container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          {info.map(({ icon: Icon, label, value }) => (
            <div key={label} className="card flex items-center gap-4 p-5">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-500/15 text-brand-300">
                <Icon size={22} />
              </span>
              <div>
                <p className="text-xs uppercase tracking-widest text-soft">{label}</p>
                <p className="font-semibold text-white">{value}</p>
              </div>
            </div>
          ))}
        </div>
        <ContactForm />
      </section>
    </>
  );
}