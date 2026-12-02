import { grotesk, inter } from "@/components/fonts/fonts";
import Image from "next/image";
import { File } from "lucide-react";
import BottomBanner from "@/components/BottomBanner";
import { Rating, RatingButton } from "@/components/ui/shadcn-io/rating";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { IAPIResponse, IPublishedCourse } from "@/types";
import { apiRoutes } from "@/lib/route";
import { getImagePath } from "@/lib/getImagePath";
import TakaIcon from "@/components/TakaIcon";
import { calculateDiscountPrice } from "@/lib/utils";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { fetchApi } from "@/lib/fetcher";
import Pagination from "@/components/Pagination";

export const metadata: Metadata = createPageMetadata({
  title: "Mental Health Courses | Soul Space",
  description:
    "Browse courses designed to improve wellbeing, build resilience, and support mental health learning.",
  path: "/courses",
});

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

const courses = async ({ searchParams }: PageProps) => {
  const { page } = await searchParams;
  let coursesData: IPublishedCourse[] = [];
  let meta = {
    total: 0,
    page: 1,
    limit: 20,
  };
  try {
    const { data } = await fetchApi.get<IAPIResponse<IPublishedCourse[]>>(
      `${apiRoutes.course.getAllActiveCourses}?page=${page ?? 1}`,
    );
    coursesData = data?.data ?? [];
    meta = data?.meta ?? meta;
  } catch {
    coursesData = [];
    meta = {
      total: 0,
      page: 1,
      limit: 20,
    };
  }

  return (
    <>
      <section className="bg-white pt-16 text-[#01292D]">
        <div className="container section-space">
          <div className="space-y-6 pb-10 sm:pb-14">
            <h1
              className={`${grotesk.className} text-[#01292D] text-4xl sm:text-5xl lg:text-6xl font-semibold`}
            >
              Courses
            </h1>
            <p className="text-lg text-[#01292D] font-normal">
              A library of resources to help you or your team with any mental
              health problem
            </p>
          </div>

          {/* courses list */}
          {!coursesData.length ? (
            <p className="text-center text-gray-500">
              No courses available at the moment.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 bg-white rounded-b-2xl">
              {coursesData.map((course: IPublishedCourse) => (
                <Link
                  key={course.id}
                  href={`/courses/${course.slug}`}
                  className="block"
                >
                  <div className="rounded-2xl border border-gray-200 shadow-xl flex flex-col h-full">
                    <div className="w-full h-[200px] md:h-[254px] relative rounded-2xl">
                      <Image
                        fill
                        className="object-cover rounded-2xl"
                        src={getImagePath(course?.thumbnail ?? "")}
                        alt={`${course?.title} thumbnail`}
                      />
                    </div>

                    <div className="flex flex-col flex-grow p-8 gap-14">
                      <div className="flex-1 space-y-3">
                        <h3
                          className={`${grotesk.className} text-[#01292D] text-2xl font-medium mt-2`}
                        >
                          {course?.title}
                        </h3>
                        <p
                          className={`${inter.className} text-[#01292D] text-base font-light mt-2`}
                        >
                          {course?.instructor?.name}{" "}
                          {course?.instructor?.educations?.[0]?.title
                            ? ","
                            : ""}{" "}
                          {course?.instructor?.educations?.[0]?.title}
                        </p>
                        <p className="flex items-center gap-1 w-32 text-sm font-medium rounded-2xl px-3 py-1 bg-[#E5EAEB]">
                          <File size={15} color="black" />{" "}
                          {course?.totalLessons} Lessons
                        </p>

                        {/* ⭐ Rating */}
                        <div className="flex items-center space-x-2 mt-2">
                          <Rating
                            defaultValue={Math.round(course?.totalReviews)}
                            readOnly
                          >
                            {Array.from({ length: 5 }).map((_, index) => (
                              <RatingButton
                                key={index}
                                className="text-yellow-500 data-[state=on]:text-yellow-500 data-[state=off]:text-gray-300"
                              />
                            ))}
                          </Rating>
                          <span className="text-orange-600 font-medium">
                            {course.totalReviews}
                          </span>
                          <span className="text-gray-500 text-sm">
                            ({course.averageRatings})
                          </span>
                        </div>

                        {/* price */}
                        <div className="flex items-center gap-2 mt-6">
                          {course.enrollment_type === "free" ? (
                            <Badge className="bg-green-500 text-white px-3 py-1">
                              Free
                            </Badge>
                          ) : (
                            <p className="text-lg flex items-center font-semibold text-gray-900">
                              <TakaIcon />
                              {calculateDiscountPrice(
                                +course.price,
                                course?.discount,
                                course?.discount_type,
                              )}
                            </p>
                          )}
                          {course.is_bestseller && (
                            <Badge className=" bg-[#C2E9EB] text-gray-800 capitalize relative z-20 rounded-sm">
                              Bestseller
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
          <div className="mt-8">
            <Pagination
              currentPage={meta.page}
              total={meta.total}
              limit={meta.limit}
              basePath={"/courses"}
            />
          </div>
        </div>
      </section>
      <BottomBanner firstColor="bg-white" />
    </>
  );
};

export default courses;
