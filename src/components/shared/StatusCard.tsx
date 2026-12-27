import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface StatusCardProps {
  icon: LucideIcon;
  tone: "success" | "danger" | "warning";
  title: string;
  message: string;
  children?: ReactNode;
}

const tones = {
  success: "bg-lime-400/15 text-lime-400",
  danger: "bg-red-500/15 text-red-400",
  warning: "bg-amber-400/15 text-amber-300",
};

export default function StatusCard({ icon: Icon, tone, title, message, children }: StatusCardProps) {
  return (
    <section className="container-x flex min-h-[65vh] items-center justify-center py-16">
      <div className="card w-full max-w-lg p-10 text-center">
        <div className={`mx-auto mb-6 grid h-16 w-16 place-items-center rounded-2xl ${tones[tone]}`}>
          <Icon size={32} />
        </div>
        <h1 className="font-display text-3xl font-bold text-white">{title}</h1>
        <p className="mt-3 text-soft">{message}</p>
        {children && <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
    </section>
  );
}