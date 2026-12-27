import { TriangleAlert } from "lucide-react";

interface ErrorStateProps {
  message?: string | null;
  onRetry?: () => void;
}

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="card flex flex-col items-center gap-3 px-6 py-14 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-red-500/10 text-red-400">
        <TriangleAlert size={26} />
      </div>
      <h3 className="font-display text-xl font-semibold text-white">Could not load data</h3>
      <p className="max-w-sm text-sm text-soft">{message || "Something went wrong. Please try again."}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-primary mt-2">
          Try again
        </button>
      )}
    </div>
  );
}