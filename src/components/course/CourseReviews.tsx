"use client";

import { useLoadMore } from "@/lib/reactQuery";
import { apiRoutes } from "@/lib/route";
import { IReview } from "@/types";
import React from "react";
import { getImagePath } from "@/lib/getImagePath";
import { format } from "date-fns";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Rating, RatingButton } from "../ui/shadcn-io/rating";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";

type Props = {
  id: string;
};
function CourseReviews({ id }: Props) {
  const {
    data,
    isLoading,
    isFetching,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useLoadMore<IReview[]>(
    apiRoutes.review.getAllCourseReviews,
    {
      reviewType: "course",
      targetId: id,
    },
    undefined,
    {
      enabled: !!id,
    },
  );

  if (isLoading || isFetching)
    return (
      <div className="flex flex-col gap-6">
        <ReviewCardSkeleton />
        <ReviewCardSkeleton />
        <ReviewCardSkeleton />
      </div>
    );
  const reviews = data?.pages.flatMap((page) => page.data ?? []) ?? [];

  if (!reviews.length) return null;

  return (
    <div className="space-y-8">
      {reviews?.map((review: IReview) => (
        <div
          key={review?.id}
          className="border rounded-xl p-6 shadow-sm flex flex-col gap-3"
        >
          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarImage
                className="object-cover"
                src={getImagePath(review?.reviewer?.profile?.avatar ?? "")}
                alt={`Profile picture of ${review?.reviewer?.profile?.name}`}
              />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{review?.reviewer?.profile?.name}</p>
              <p className="text-sm text-gray-500">
                Posted on {format(new Date(review?.createdAt), "dd MMM, yyyy")}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Rating defaultValue={review?.rating} readOnly>
              {Array.from({ length: 5 }).map((_, index) => (
                <RatingButton
                  key={index}
                  className="text-yellow-500 data-[state=on]:text-yellow-500 data-[state=off]:text-gray-300"
                />
              ))}
            </Rating>
          </div>
          <p className="text-gray-700 leading-relaxed">{review?.comment}</p>
        </div>
      ))}
      {isFetchingNextPage && <ReviewCardSkeleton />}

      <div className="flex items-center gap-2 justify-between mt-3">
        {hasNextPage && (
          <Button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="text-xs py-2 h-max w-full"
            variant={"outline"}
          >
            See More
          </Button>
        )}
      </div>
    </div>
  );
}

export default CourseReviews;

function ReviewCardSkeleton() {
  return (
    <div className="border rounded-xl p-6 shadow-sm flex flex-col gap-3 animate-pulse">
      <div className="flex items-center gap-4">
        {/* Avatar skeleton */}
        <Skeleton className="w-12 h-12 rounded-full" />
        <div className="flex flex-col gap-1 flex-1">
          <Skeleton className="h-4 w-32 rounded-md" /> {/* Name */}
          <Skeleton className="h-3 w-24 rounded-md" /> {/* Posted date */}
        </div>
      </div>

      {/* Rating skeleton */}
      <div className="flex items-center gap-2">
        {Array.from({ length: 5 }).map((_, idx) => (
          <Skeleton key={idx} className="w-5 h-5 rounded-full" />
        ))}
      </div>

      {/* Comment skeleton */}
      <Skeleton className="h-4 w-full rounded-md" />
      <Skeleton className="h-4 w-full rounded-md" />
      <Skeleton className="h-4 w-3/4 rounded-md" />
    </div>
  );
}
