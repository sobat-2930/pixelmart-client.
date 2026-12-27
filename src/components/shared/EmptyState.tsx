import { PackageSearch } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  message?: string;
}

export default function EmptyState({ title = "Nothing here yet", message }: EmptyStateProps) {
  return (
    <div className="card flex flex-col items-center gap-3 px-6 py-14 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-500/10 text-brand-300">
        <PackageSearch size={26} />
      </div>
      <h3 className="font-display text-xl font-semibold text-white">{title}</h3>
      {message && <p className="max-w-sm text-sm text-muted">{message}</p>}
    </div>
  );
}