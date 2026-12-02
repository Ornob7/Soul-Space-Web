"use client";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Props {
  count?: number; // Number of skeleton items
}

export default function ChatListSkeleton({ count = 3 }: Props) {
  return (
    <div className="space-y-1 p-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg animate-pulse"
        >
          <div className="flex items-center gap-3">
            <Avatar>
              <Skeleton className="w-10 h-10 rounded-full" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>

            <div className="flex flex-col gap-1 w-[150px]">
              <Skeleton className="h-3 w-full rounded" />
              <Skeleton className="h-2 w-full rounded" />
            </div>
          </div>

          <div className="flex flex-col items-end gap-1">
            <Skeleton className="h-2 w-6 rounded" />
            <Skeleton className="h-2 w-2 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
