import { Skeleton } from "../ui/skeleton";

export function ImpactSectionSkeleton() {
  return (
    <div className="px-4 py-28 xl:px-30">
      <div className="flex flex-col md:flex-row gap-5">
        {/* Left side */}
        <div className="space-y-6 md:w-1/2">
          {/* badge */}
          <Skeleton className="h-8 w-28 rounded-full" />

          {/* heading */}
          <Skeleton className="h-12 lg:h-20 w-10/12" />

          {/* description */}
          <div className="space-y-2">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-11/12" />
            <Skeleton className="h-5 w-9/12" />
          </div>

          {/* stats */}
          <div className="flex justify-between">
            {/* left stat */}
            <div className="w-5/12 space-y-3">
              <Skeleton className="h-14 w-24" />
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-10/12" />
            </div>

            {/* divider */}
            <Skeleton className="w-[1px] h-32" />

            {/* right stat */}
            <div className="w-5/12 space-y-3">
              <Skeleton className="h-14 w-20" />
              <Skeleton className="h-5 w-36" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-10/12" />
            </div>
          </div>
        </div>

        {/* Image skeleton */}
        <div className="md:w-1/2">
          <Skeleton className="w-full h-[420px] rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
