"use client";

import { useLoadMore } from "@/lib/reactQuery";
import { apiRoutes } from "@/lib/route";
import { IAPIResponse, IEnrolledCourses } from "@/types";
import Image from "next/image";
import React from "react";
import { Badge } from "../ui/badge";
import { getImagePath } from "@/lib/getImagePath";
import { File } from "lucide-react";
import DashboardCourseCardSkeleton from "./DashboardCourseCardSkeleton";
import { Button } from "../ui/button";

type Props = {
  initialData?: IAPIResponse<IEnrolledCourses[]>;
  searchTerm?: string | null;
};
function DashboardCourses({ initialData, searchTerm }: Props) {
  const {
    data,
    isLoading,
    isFetching,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useLoadMore<IEnrolledCourses[]>(
    apiRoutes.course.getMyEnrolledCourses,
    {
      searchTerm: searchTerm,
    },
    [
      {
        data: initialData?.data ?? [],
        meta: initialData?.meta ?? { limit: 20, page: 1, total: 0 },
      },
    ],
  );

  if (isLoading || isFetching)
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 py-5">
        <DashboardCourseCardSkeleton />
        <DashboardCourseCardSkeleton />
        <DashboardCourseCardSkeleton />
      </div>
    );

  const courses = data?.pages.flatMap((page) => page.data ?? []) ?? [];
  if (!courses || !courses.length)
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p>No Enrollment Courses Found</p>
      </div>
    );

  return (
    <section className="space-y-6 py-5">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
        {courses?.map((course) => (
          <div className="shadow rounded-2xl p-4 bg-white" key={course.id}>
            <div className="relative w-full h-[220px] md:h-[270px] rounded-2xl">
              <Image
                fill
                className="object-cover rounded-2xl"
                src={getImagePath(course?.course?.thumbnail ?? "")}
                alt={course?.course?.title}
              />
            </div>
            <div className="flex flex-col text-[#01292D] mt-6">
              <h3 className="text-[25px] font-medium dark:text-gray-400">
                {course?.course?.title}
              </h3>
              <Badge className="flex items-center mt-4 bg-[#E5EAEB] dark:bg-gray-400 rounded-full px-2.5 py-1 text-[#01292D]">
                <File size={16} />
                {course?.course?.totalLessons} Lessons
              </Badge>
            </div>
          </div>
        ))}
        {isFetchingNextPage && (
          <>
            <DashboardCourseCardSkeleton />
            <DashboardCourseCardSkeleton />
            <DashboardCourseCardSkeleton />
          </>
        )}
      </div>

      {hasNextPage && (
        <Button
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
          className="text-xs py-2 h-max w-full"
          variant={"outline"}
          size={"sm"}
        >
          See More
        </Button>
      )}
    </section>
  );
}

export default DashboardCourses;
