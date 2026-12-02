"use client";
import { useLoadMore } from "@/lib/reactQuery";
import { apiRoutes } from "@/lib/route";
import { IAPIResponse, IBlog } from "@/types";
import React from "react";
import BlogCardSkeleton from "./BlogCardSkeleton";
import { Button } from "../ui/button";
import Blog from "./Blog";

type Props = {
  initialData: IAPIResponse<IBlog[]>;
};
function Blogs({ initialData }: Props) {
  const {
    data,
    isLoading,
    isFetching,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useLoadMore<IBlog[]>(apiRoutes.blog.getAllPublishedBlog, undefined, [
    {
      data: initialData?.data,
      meta: initialData?.meta,
    },
  ]);
  if (isLoading || isFetching) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-8">
        {[1, 2, 3].map((_, index) => (
          <BlogCardSkeleton key={index} />
        ))}
      </div>
    );
  }
  const blogData = data?.pages?.flatMap((page) => page?.data ?? []) ?? [];
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-8">
        {blogData?.slice(1, blogData?.length)?.map((blog: IBlog) => {
          return <Blog blog={blog} key={blog?.id} />;
        })}
        {isFetchingNextPage && (
          <>
            <BlogCardSkeleton />
            <BlogCardSkeleton />
            <BlogCardSkeleton />
          </>
        )}
      </div>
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

export default Blogs;
