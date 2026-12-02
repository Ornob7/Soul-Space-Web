"use client";

import { BookmarkCheck } from "lucide-react";
import Image from "next/image";
import { ScrollArea } from "./ui/scroll-area"; // You can use any toast library
import { ISavedBlog } from "@/types";
import { useLoadMore } from "@/lib/reactQuery";
import { apiRoutes } from "@/lib/route";
import { Button } from "./ui/button";
import { getImagePath } from "@/lib/getImagePath";
import ReadBlogCardSkeleton from "./blog/ReadBlogCardSkeleton";
import AlertModal from "./AlertModal";
import toast from "react-hot-toast";
import { useState } from "react";
import { api } from "@/lib/api";

type Props = {
  searchTerm?: string | null;
};
const ReadBlogs = ({ searchTerm }: Props) => {
  const [isPending, setIsPending] = useState(false);
  const {
    data,
    isLoading,
    isFetching,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    refetch,
    error,
  } = useLoadMore<ISavedBlog[]>(apiRoutes.blog.getAllMySavedBlogs, {
    searchTerm: searchTerm,
  });

  if (isLoading || isFetching) {
    return (
      <ScrollArea className="max-h-124 rounded-2xl border flex items-center justify-center">
        {[1, 2, 3].map((_, index) => (
          <ReadBlogCardSkeleton key={index} />
        ))}
      </ScrollArea>
    );
  }

  if (error) {
    return (
      <ScrollArea className="max-h-124 rounded-2xl border">
        <div className="p-4 text-center text-red-600">
          <p>{(error as any)?.data?.message}</p>
          <button
            onClick={() => refetch()}
            className="mt-2 text-sm text-blue-600 hover:underline"
          >
            Try again
          </button>
        </div>
      </ScrollArea>
    );
  }

  const blogs = data?.pages.flatMap((page) => page.data ?? []) ?? [];

  if (blogs.length === 0) {
    return (
      <ScrollArea className="max-h-124 rounded-2xl border flex items-center justify-center">
        <div className="text-center py-12">
          <p className="text-gray-600">No blogs available at the moment.</p>
        </div>
      </ScrollArea>
    );
  }

  const handleUnSavedBlog = async (blogId: string) => {
    try {
      setIsPending(true);
      await api.post(apiRoutes.blog.toggleSaveBlog, {
        contentId: blogId,
        contentType: "blog",
      });
      refetch();
    } catch (error: any) {
      toast.error(error?.data?.message || "Something went wrong");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <ScrollArea className="max-h-124 space-y-5 rounded-2xl border bg-white">
      <div className="flex flex-col gap-5 p-3">
        {blogs.map(({ blog }) => {
          return (
            <div
              key={blog.id}
              className="flex items-center h-[110px] gap-4 p-3 rounded-xl bg-white dark:bg-gray-600/30 shadow-sm hover:shadow-md transition hover:bg-gray-50 group"
            >
              {/* Left: Image with green corner */}
              <div className="relative p-2 w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={getImagePath(blog.thumbnail ?? "")}
                  alt={blog?.title}
                  width={96}
                  height={96}
                  className="object-cover relative z-30 w-full h-full rounded-lg"
                />
                {/* Green corner accent */}
                <div className="absolute z-1 top-0 left-0 w-8 h-8 bg-green-500 rounded-br-lg"></div>
              </div>

              <div className="flex-1 flex flex-col justify-between h-full">
                <h3 className="text-[15px] font-medium text-gray-900 dark:text-gray-400 mb-1 line-clamp-2">
                  {blog?.title}
                </h3>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="relative size-8 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src={getImagePath(blog?.author?.avatar ?? "")}
                        alt={
                          blog?.author?.first_name +
                          " " +
                          blog?.author?.last_name
                        }
                        fill
                        className="object-cover"
                        sizes="32px"
                      />
                    </div>

                    <p className="text-sm text-gray-600 dark:text-gray-400 font-medium truncate">
                      {blog?.author?.first_name + " " + blog?.author?.last_name}
                    </p>
                  </div>
                  <AlertModal
                    trigger={
                      <button className="cursor-pointer bg-gray-100 rounded-full p-3">
                        <BookmarkCheck size={18} className="fill-current" />
                      </button>
                    }
                    isPending={isPending}
                    onConfirm={async (open, setOpen) => {
                      await handleUnSavedBlog(blog.id);
                      setOpen(open);
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}

        {isFetchingNextPage && (
          <>
            {[1, 2, 3].map((_, index) => (
              <ReadBlogCardSkeleton key={index} />
            ))}
          </>
        )}
      </div>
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
    </ScrollArea>
  );
};

export default ReadBlogs;
