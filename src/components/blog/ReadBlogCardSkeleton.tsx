import { Skeleton } from "@/components/ui/skeleton";

const ReadBlogCardSkeleton = () => {
  return (
    <div className="flex items-center gap-4 p-3 rounded-xl shadow-sm bg-white dark:bg-gray-600/30">
      {/* Left: Image skeleton */}
      <div className="relative p-2 w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
        <Skeleton className="w-full h-full rounded-lg" />
        {/* Green corner accent placeholder */}
        <div className="absolute top-0 left-0 w-8 h-8 bg-green-500/40 rounded-br-lg" />
      </div>

      {/* Right: Content */}
      <div className="flex-1 min-w-0 space-y-2">
        {/* Title */}
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />

        {/* Author */}
        <div className="flex items-center gap-2">
          <Skeleton className="w-6 h-6 rounded-full" />
          <Skeleton className="h-3 w-24" />
        </div>

        {/* Date */}
        <Skeleton className="h-3 w-20" />
      </div>

      {/* Bookmark icon */}
      <Skeleton className="w-5 h-5 rounded-sm" />
    </div>
  );
};

export default ReadBlogCardSkeleton;
