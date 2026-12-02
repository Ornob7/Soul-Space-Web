import { Skeleton } from "@/components/ui/skeleton";

export function TestGameSkeletonCard() {
  return (
    <div className="flex flex-col items-center justify-between rounded-2xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.15)] animate-pulse pt-8">
      {/* text skeleton */}
      <div className="space-y-3 px-6 pb-8 w-full">
        <Skeleton className="h-4 w-20 rounded-md" /> {/* SELF TEST label */}
        <Skeleton className="h-6 w-32 rounded-md" /> {/* Title */}
        <Skeleton className="h-4 w-full rounded-md" />{" "}
        {/* Description line 1 */}
        <Skeleton className="h-4 w-5/6 rounded-md" /> {/* Description line 2 */}
      </div>

      {/* image skeleton */}
      <div className="flex flex-col items-center w-full px-6">
        <Skeleton className="h-48 w-full rounded-sm" /> {/* Image */}
        <Skeleton className="h-9 w-32 rounded-3xl mt-8" /> {/* Button */}
      </div>
    </div>
  );
}
