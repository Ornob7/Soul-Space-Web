import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

import { grotesk, inter } from "@/components/fonts/fonts";
import {
  BookOpen,
  ClockAlert,
  FileText,
  Globe,
  PlayCircle,
} from "lucide-react";
import BottomBanner from "@/components/BottomBanner";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import { api } from "@/lib/api";
import { IAPIResponse, ICourse } from "@/types";
import { apiRoutes } from "@/lib/route";

import parse from "html-react-parser";
import CourseReviews from "@/components/course/CourseReviews";
import CoursePriceCard from "@/components/course/CoursePriceCard";
import { format } from "date-fns";
import { Rating, RatingButton } from "@/components/ui/shadcn-io/rating";
import Contents from "@/components/course/Contents";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { getImagePath } from "@/lib/getImagePath";
export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  if (!slug) {
    return createPageMetadata({
      title: "Course details | Soul Space",
      path: "/courses",
      noIndex: true,
    });
  }

  try {
    const res = await api.get<IAPIResponse<ICourse>>(
      `${apiRoutes.course.getCourseBySlug}/${slug}`,
    );

    const course = res.data?.data;

    if (!course) {
      return createPageMetadata({
        title: "Course not found | Soul Space",
        path: "/courses",
        noIndex: true,
      });
    }

    return createPageMetadata({
      title: course.title,
      description: course.description,
      path: `/courses/${course.slug}`,
      image: course.thumbnail ? getImagePath(course.thumbnail) : undefined,
    });
  } catch {
    return createPageMetadata({
      title: "Course not found | Soul Space",
      path: "/courses",
      noIndex: true,
    });
  }
}

export default async function CourseDetails({ params }: Props) {
  const { slug } = await params;

  if (!slug) return notFound();

  let course: ICourse | null = null;

  try {
    // Forward the visitor's session so enrolled students get locked lessons.
    const token = (await cookies()).get("accessToken")?.value;
    const res = await api.get<IAPIResponse<ICourse>>(
      `${apiRoutes.course.getCourseBySlug}/${slug}`,
      token ? { headers: { Authorization: `Bearer ${token}` } } : undefined,
    );

    course = res.data?.data ?? null;

    if (!course) return notFound();
  } catch {
    return notFound();
  }

  return (
    <>
      <section className="bg-white text-[#01292D] relative">
        {/* Banner */}
        <div className="bg-[#01292D]">
          <div className="container text-white section-space w-full h-[623px] flex gap-2 mt-12">
            <div className="w-1/2 lg:w-[35%] mx-auto">
              <div>
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink asChild>
                        <Link href="/courses">Courses</Link>
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbLink asChild>
                        <Link href={`/courses/${course?.slug}`}>
                          {course?.title}
                        </Link>
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              </div>

              <div className="mt-6 lg:mt-15 space-y-4">
                <h1
                  className={`${grotesk.className} text-3xl lg:text-[56px] font-semibold`}
                >
                  {course?.title}
                </h1>
                <p
                  className={`${inter.className} text-sm lg:text-lg font-medium`}
                >
                  {course?.description}
                </p>
                <div className="flex gap-4">
                  <p
                    className={`${inter.className} text-xs capitalize lg:text-base font-normal`}
                  >
                    Category: {course?.tags?.join(", ")}
                  </p>
                  {course?.is_bestseller && (
                    <Badge className="text-xs lg:text-base font-normal">
                      Bestseller
                    </Badge>
                  )}
                </div>
                <p className={`${inter.className} text-sm lg:text-base pt-5`}>
                  Created by{" "}
                  <span className="text-[#2BB673] underline">
                    {course?.instructor?.name}{" "}
                    {course?.instructor?.educations?.[0]?.title && ","}{" "}
                    {course?.instructor?.educations?.[0]?.title}
                  </span>
                </p>
                <div className="flex items-center gap-5">
                  <p
                    className={`${inter.className} text-sm flex items-center gap-2`}
                  >
                    <ClockAlert size={18} />
                    Last Updated{" "}
                    {format(new Date(course?.updatedAt), "dd/MM/yyyy")}
                  </p>
                  <p
                    className={`${inter.className} text-sm flex items-center capitalize gap-2`}
                  >
                    <Globe size={18} />
                    {course?.languages?.join(", ")}
                  </p>
                </div>
                {/* ⭐ Rating */}
                <div
                  className={`flex items-center space-x-2 text-base mt-2 ${inter.className}`}
                >
                  <span className="text-yellow-600 font-medium">
                    {course.averageRatings}
                  </span>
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
                  <span className="text-white">({course.totalReviews})</span>
                </div>
              </div>
            </div>

            <CoursePriceCard course={course} />
          </div>
        </div>

        {/* Tabs Section */}
        <div className="container section-space">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="flex justify-center bg-[#E5EAEB] rounded-t-lg rounded-b-none overflow-hidden w-full lg:w-8/12 border-t-2 py-6.5">
              <TabsTrigger
                value="overview"
                className="flex items-center gap-2 px-6 lg:px-16 py-6 text-[#01292D]  transition-all"
              >
                <BookOpen size={18} />
                Overview
              </TabsTrigger>

              <TabsTrigger
                value="curriculum"
                className="flex items-center gap-2 px-6 lgpx-16 py-6 text-[#01292D]  transition-all"
              >
                <PlayCircle size={18} />
                Curriculum
              </TabsTrigger>

              <TabsTrigger
                value="reviews"
                className="flex items-center gap-2 px-6 lgpx-16 py-6 text-[#01292D]  transition-all"
              >
                <FileText size={18} />
                Reviews
              </TabsTrigger>
            </TabsList>

            {/* OVERVIEW */}
            <TabsContent value="overview">
              <div className="p-5 w-8/12">
                <h2
                  className={`${grotesk.className} text-[26px] font-medium mb-4`}
                >
                  About the course
                </h2>
                <p className={`${grotesk.className} text-base font-normal`}>
                  {parse(course?.about_course ?? "")}
                </p>
              </div>
            </TabsContent>

            {/* CURRICULUM */}
            <TabsContent value="curriculum">
              <div className="p-5 w-8/12">
                <h2
                  className={`${grotesk.className} text-[26px] font-medium mb-6`}
                >
                  The Course Curriculum
                </h2>
                <Accordion
                  type="single"
                  collapsible
                  className="w-full space-y-2"
                >
                  {course?.modules.map((mod, i) => (
                    <AccordionItem key={i} value={`chapter-${i}`}>
                      <AccordionTrigger
                        className={`${inter.className} py-0 cursor-pointer text-lg font-semibold`}
                      >
                        Chapter {i + 1}: {mod.title}
                      </AccordionTrigger>
                      <AccordionContent className="pl-5 space-y-5">
                        <Contents contents={mod.contents} />
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </TabsContent>

            {/* REVIEWS */}
            <TabsContent value="reviews">
              <div className="w-8/12 p-5">
                <h2
                  className={`${grotesk.className} text-3xl font-semibold mb-6`}
                >
                  Reviews
                </h2>
                <CourseReviews id={course?.id} />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
      <BottomBanner firstColor="bg-white" />
    </>
  );
}
