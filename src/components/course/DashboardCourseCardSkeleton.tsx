import { Skeleton } from "@/components/ui/skeleton";

function DashboardCourseCardSkeleton() {
  return (
    <div className="max-w-lg px-10 py-2 bg-white rounded-2xl">
      {/* Image skeleton */}
      <Skeleton className="w-full h-[300px] rounded-lg" />

      <div className="flex flex-col mt-6 gap-4">
        {/* Title */}
        <Skeleton className="h-7 w-3/4" />

        {/* Lessons badge */}
        <Skeleton className="h-8 w-32 rounded-full" />
      </div>
    </div>
  );
}
export default DashboardCourseCardSkeleton;
