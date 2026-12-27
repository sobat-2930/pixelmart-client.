import type { ReactNode } from "react";
import { ShieldCheck, Download, Sparkles } from "lucide-react";

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

const perks = [
  { icon: Sparkles, text: "Thousands of creator-made digital assets" },
  { icon: ShieldCheck, text: "Secure, server-verified payments" },
  { icon: Download, text: "Instant downloads after purchase" },
];

export default function AuthShell({ title, subtitle, children, footer }: AuthShellProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-brand-500/20 blur-[110px]" />
      <div className="container-x relative grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-20">
        <div className="hidden lg:block">
          <span className="eyebrow">PixelMart account</span>
          <h2 className="mt-6 font-display text-5xl font-bold leading-tight text-white">
            Your creative <span className="text-lime-400">toolbox</span> starts here.
          </h2>
          <ul className="mt-8 space-y-4">
            {perks.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-soft">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500/15 text-brand-300">
                  <Icon size={18} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="card mx-auto w-full max-w-md p-8 shadow-2xl">
          <h1 className="font-display text-3xl font-bold text-white">{title}</h1>
          <p className="mt-2 text-sm text-soft">{subtitle}</p>
          <div className="mt-6">{children}</div>
          <div className="mt-6 text-center text-sm text-soft">{footer}</div>
        </div>
      </div>
    </section>
  );
}