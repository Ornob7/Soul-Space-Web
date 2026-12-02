import { Skeleton } from "@/components/ui/skeleton";

function BlogCardSkeleton() {
  return (
    <div className="rounded-2xl border border-gray-200 shadow-xl flex flex-col h-full animate-pulse">
      {/* Image */}
      <Skeleton className="w-full h-56 rounded-t-2xl" />

      <div className="flex flex-col flex-grow p-8 gap-14">
        {/* Text section */}
        <div className="flex-1 space-y-3">
          <Skeleton className="h-4 w-24 rounded-md" /> {/* Category */}
          <Skeleton className="h-6 w-3/4 rounded-md" /> {/* Title */}
          <Skeleton className="h-4 w-full rounded-md" />
          <Skeleton className="h-4 w-5/6 rounded-md" />
        </div>

        {/* Author section */}
        <div className="flex items-center gap-4">
          <Skeleton className="w-10 h-10 rounded-full" /> {/* Avatar */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-28 rounded-md" /> {/* Name */}
            <Skeleton className="h-3 w-32 rounded-md" />{" "}
            {/* Date & read time */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BlogCardSkeleton;
