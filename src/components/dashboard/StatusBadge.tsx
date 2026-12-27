const tones: Record<string, string> = {
  paid: "bg-lime-400/15 text-lime-400",
  completed: "bg-lime-400/15 text-lime-400",
  approved: "bg-lime-400/15 text-lime-400",
  active: "bg-lime-400/15 text-lime-400",
  pending: "bg-amber-400/15 text-amber-300",
  processing: "bg-amber-400/15 text-amber-300",
  failed: "bg-red-500/15 text-red-400",
  cancelled: "bg-red-500/15 text-red-400",
  rejected: "bg-red-500/15 text-red-400",
  blocked: "bg-red-500/15 text-red-400",
  archived: "bg-ink-600 text-soft",
    expired: "bg-red-500/15 text-red-400",
  disabled: "bg-ink-600 text-soft",
  exhausted: "bg-amber-400/15 text-amber-300",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
        tones[status] ?? "bg-ink-600 text-soft"
      }`}
    >
      {status}
    </span>
  );
}