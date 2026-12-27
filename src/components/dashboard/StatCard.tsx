import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  tone?: "brand" | "lime" | "amber" | "pink";
}

const tones = {
  brand: "bg-brand-500/15 text-brand-300",
  lime: "bg-lime-400/15 text-lime-400",
  amber: "bg-amber-400/15 text-amber-300",
  pink: "bg-pink-500/15 text-pink-300",
};

export default function StatCard({ icon: Icon, label, value, tone = "brand" }: StatCardProps) {
  return (
    <div className="card flex items-center gap-4 p-5 transition hover:border-brand-500/50">
      <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${tones[tone]}`}>
        <Icon size={22} />
      </div>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-widest text-soft">{label}</p>
        <p className="mt-1 truncate font-display text-2xl font-bold text-white">{value}</p>
      </div>
    </div>
  );
}