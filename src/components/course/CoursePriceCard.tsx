"use client";
import { getImagePath } from "@/lib/getImagePath";
import { IAPIResponse, ICourse, UserStatus } from "@/types";
import Image from "next/image";
import React, { Fragment } from "react";
import TakaIcon from "../TakaIcon";
import {
  calculateDays,
  calculateDiscountPercentage,
  calculateDiscountPrice,
} from "@/lib/utils";
import { File, Hourglass, Puzzle, SlidersHorizontal } from "lucide-react";
import { Button } from "../ui/button";
import { useAuth } from "@/components/providers/authContext";
import Link from "next/link";
import { useFetch } from "@/lib/reactQuery";
import { apiRoutes } from "@/lib/route";
import toast from "react-hot-toast";
import axios from "@/lib/axios";

type Props = {
  course: ICourse;
};
function CoursePriceCard({ course }: Props) {
  const [loading, setLoading] = React.useState(false);
  const { auth } = useAuth();
  const { data, isLoading, refetch } = useFetch<
    IAPIResponse<{ isEnrolled: boolean }>
  >(
    `${apiRoutes.course.checkCourseEnroll}/${auth?.user?.id}/${course.id}`,
    undefined,
    {
      enabled: !!auth?.user?.id && !!course?.id,
      queryKey: [
        `${apiRoutes.course.checkCourseEnroll}/${auth?.user?.id}/${course.id}`,
        undefined,
      ],
    },
  );

  const handleEnrollment = async () => {
    try {
      if (auth.user?.status === UserStatus.PENDING) {
        throw new Error("Your account is not verified yet ");
      }
      setLoading(true);
      if (course.enrollment_type === "paid") {
        const epsUrl = await axios.post(`${apiRoutes.eps.initialize}`, {
          totalAmount: calculateDiscountPrice(
            +course?.price,
            course?.discount,
            course?.discount_type,
          ),
          customerName: auth?.user?.profile?.name,
          customerEmail: auth?.user?.email,
          customerPhone: auth?.user?.profile?.number,
          customerAddress: auth?.user?.profile?.address,
          successUrl: `${process.env.NEXT_PUBLIC_API_BASE_URL}${apiRoutes.eps.callback}/${course.id}?type=course&&userId=${auth?.user?.id}`,
          failUrl: `${process.env.NEXT_PUBLIC_API_BASE_URL}${apiRoutes.eps.callback}/${course.id}?type=course&&userId=${auth?.user?.id}`,
          cancelUrl: `${process.env.NEXT_PUBLIC_API_BASE_URL}${apiRoutes.eps.callback}/${course.id}?type=course&&userId=${auth?.user?.id}`,
        });
        const epsUrlData = await epsUrl.data;
        window.location.href = epsUrlData?.data?.RedirectURL;
      } else {
        const res = await axios.post(
          `${apiRoutes.course.enrollCourse}/${course.id}`,
        );
        const data = await res.data;
        refetch();
        toast.success(data?.message);
      }
    } catch (error: any) {
      toast.error(
        error?.data?.message || error?.message || "Something went wrong",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 relative">
      {/* card container */}
      <div className="w-full max-w-sm h-fit p-3 bg-white rounded-2xl absolute z-30 right-0 lg:right-10 top-0 md:top-28 2xl:top-40 shadow-[0_4px_10px_rgba(0,0,0,0.1),0_2px_6px_rgba(0,0,0,0.05)]">
        <div className="w-full h-[200px] md:h-[254px] relative rounded-lg">
          <Image
            fill
            src={getImagePath(course?.thumbnail ?? "")}
            alt={course?.title ?? ""}
          ></Image>
        </div>
        {/* texts */}
        {/* price and discounts */}
        <div className="flex gap-2 items-center pt-3 pb-1.5">
          <p className="text-gray-900  text-2xl font-bold">
            {course.enrollment_type === "free" ? (
              "Free"
            ) : (
              <span className="flex items-center">
                <TakaIcon />
                {calculateDiscountPrice(
                  +course?.price,
                  course?.discount,
                  course?.discount_type,
                )}
              </span>
            )}
          </p>
          {course?.enrollment_type === "paid" && (
            <>
              <p className="line-through h-full flex items-center text-gray-500">
                <TakaIcon />
                {course?.price}
              </p>
              <p className="text-gray-500 font-medium">
                {calculateDiscountPercentage(
                  +course?.price,
                  course?.discount,
                  course?.discount_type,
                )}
                % off
              </p>
            </>
          )}
        </div>

        <p className="flex justify-center text-sm items-center bg-[#E5EAEB] text-[#01292D] gap-1 w-fit px-3 rounded-xl">
          <File size={14} /> {course?.totalLessons} Lessons
        </p>
        {/* stats */}
        <div className="flex flex-col mt-4 text-[#01292D] text-sm font-normal gap-2">
          <p className="flex items-center">
            <span className="text-[#2BB673] mr-2">
              <SlidersHorizontal size={14} />
            </span>{" "}
            <span className="font-semibold mr-2">Course Level:</span>{" "}
            <span className="capitalize">{course?.level}</span>
          </p>
          <p className="flex items-center">
            <span className="text-[#2BB673] mr-2">
              <Hourglass size={14} />
            </span>{" "}
            <span className="font-semibold mr-2">Enrollment Validity:</span>{" "}
            {calculateDays(course?.last_enrolled_date)} days
          </p>
          <p className="flex items-center">
            <span className="text-[#2BB673] mr-2">
              <Puzzle size={14} />
            </span>{" "}
            <span className="font-semibold mr-2">Quiz:</span>{" "}
            {course?.totalQuizzes}
          </p>
        </div>
        {/* Button */}
        <div className="mt-4">
          {auth?.isAuthenticated ? (
            <Fragment>
              {calculateDays(course?.last_enrolled_date) <= 0 ? (
                <Button
                  disabled
                  className="bg-[#2BB673] text-white rounded-[8px] w-full"
                >
                  Enroll Close
                </Button>
              ) : (
                <Button
                  onClick={handleEnrollment}
                  disabled={!!data?.data?.isEnrolled || isLoading || loading}
                  className="bg-[#2BB673] text-white rounded-[8px] w-full"
                >
                  {data?.data?.isEnrolled ? "Enrolled" : "Enroll Now"}
                </Button>
              )}
            </Fragment>
          ) : (
            <Link href={"/login"}>
              <Button className="bg-[#2BB673] text-white rounded-[8px] w-full">
                Log In
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default CoursePriceCard;
