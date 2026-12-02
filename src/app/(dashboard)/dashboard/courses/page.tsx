import React from "react";
import { api } from "@/lib/api";
import { IAPIResponse, IEnrolledCourses } from "@/types";
import { apiRoutes } from "@/lib/route";
import DashboardCourses from "@/components/course/DashboardCourses";
import { cookies } from "next/headers";

const page = async () => {
  const data = await api
    .get<IAPIResponse<IEnrolledCourses[]>>(
      apiRoutes.course.getMyEnrolledCourses,
      {
        headers: {
          Authorization: `Bearer ${
            (await cookies()).get("accessToken")?.value
          }`,
        },
      },
    )
    .then((res) => res.data)
    .catch((err) => console.log(err));

  return (
    <DashboardCourses
      initialData={
        data ?? {
          data: [],
          meta: {
            total: 0,
            limit: 20,
            page: 1,
          },
          success: false,
          message: "",
        }
      }
    />
  );
};

export default page;
