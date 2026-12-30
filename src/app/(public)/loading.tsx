import { Skeleton } from "@/components/ui/skeleton";

export default function PublicLoading() {
  return (
    <div className="container-x space-y-6 py-12">
      <Skeleton className="h-10 w-1/3 bg-ink-700" />
      <Skeleton className="h-6 w-2/3 bg-ink-700" />
      <div className="grid gap-6 pt-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-72 rounded-2xl bg-ink-700" />
        ))}
      </div>
    </div>
  );
}