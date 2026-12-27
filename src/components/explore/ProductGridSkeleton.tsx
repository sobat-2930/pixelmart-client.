import { Skeleton } from "@/components/ui/skeleton";

export default function ProductGridSkeleton({ count = 9 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card overflow-hidden">
          <Skeleton className="aspect-[4/3] w-full rounded-none bg-ink-700" />
          <div className="space-y-3 p-5">
            <Skeleton className="h-5 w-3/4 bg-ink-700" />
            <Skeleton className="h-4 w-1/3 bg-ink-700" />
            <Skeleton className="h-4 w-1/2 bg-ink-700" />
            <div className="flex justify-between pt-2">
              <Skeleton className="h-7 w-16 bg-ink-700" />
              <Skeleton className="h-9 w-28 bg-ink-700" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}