"use client";
import { useFetch } from "@/lib/reactQuery";
import { apiRoutes } from "@/lib/route";
import { IAPIResponse, ICounsellingService } from "@/types";
import React from "react";
import { Skeleton } from "../ui/skeleton";
import Image from "next/image";
import { getImagePath } from "@/lib/getImagePath";
import { grotesk, inter } from "../fonts/fonts";
import { Clock } from "lucide-react";
import TakaIcon from "../TakaIcon";
import Link from "next/link";
import { Button } from "../ui/button";

function Services() {
  const { data, isLoading } = useFetch<IAPIResponse<ICounsellingService[]>>(
    apiRoutes.counsellingTypes.getAllActiveCounsellingTypes,
    {
      limit: 20,
      sortOrder: "ASC",
    },
  );
  if (isLoading)
    return (
      <div className="mt-15 w-full grid gap-6 md:grid-cols-3 lg:grid-cols-3">
        {[1, 2, 3].map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-gray-200 shadow-xl flex flex-col h-full overflow-hidden"
          >
            {/* Image Skeleton */}
            <Skeleton className="h-[220px] w-full rounded-t-2xl" />

            <div className="flex flex-col flex-grow px-8 py-6">
              {/* Title */}
              <Skeleton className="h-7 w-3/4" />

              {/* Description */}
              <Skeleton className="h-4 w-full mt-3" />
              <Skeleton className="h-4 w-5/6 mt-2" />

              {/* Duration + Price */}
              <div className="mt-6 space-y-3">
                <Skeleton className="h-7 w-[140px] rounded-full" />
                <Skeleton className="h-6 w-[160px]" />
              </div>

              {/* Button */}
              <div className="mt-auto">
                <Skeleton className="h-12 w-full rounded-lg my-6" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  const counselings = data?.data || [];
  return (
    <div className="mt-15 w-full grid gap-6 md:grid-cols-3 lg:grid-cols-3">
      {counselings?.map((service: ICounsellingService) => (
        <div
          key={service?.id}
          className="rounded-2xl border border-gray-200 shadow-xl flex flex-col h-full"
        >
          <div className="w-full h-[200px] md:h-[240px] relative rounded-2xl">
            <Image
              fill
              className="object-cover w-full rounded-2xl"
              src={getImagePath(service?.thumbnail ?? "")}
              alt={`Photo of ${service?.title}`}
            />
          </div>

          <div className="flex flex-col flex-grow px-8 py-6">
            <h3
              className={`${grotesk.className} text-[#01292D] text-2xl font-medium`}
            >
              {service?.title}
            </h3>
            <p
              className={`${inter.className} text-[#01292D] text-base font-light mt-2`}
            >
              {service?.description}
            </p>

            <div className="mt-6">
              <p className="bg-[#E5EAEB] max-w-[140px] text-base text-black flex py-1 px-2 font-medium rounded-full">
                <span className="mr-1">
                  <Clock />
                </span>
                {service?.duration} minutes
              </p>

              <p
                className={`${inter.className} text-lg font-bold text-[#2BB673] flex items-center mt-3.5`}
              >
                <TakaIcon fontSize={"22"} /> {service?.price_min}-
                {service?.price_max} BDT
              </p>
            </div>

            {/* Push button to bottom */}
            <div className="mt-auto">
              <Link href={`/services/counselors?type=${service?.id}`}>
                <Button className="bg-[#023439] text-lg font-semibold text-white w-full my-6 px-6 py-3">
                  Get Started Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Services;
