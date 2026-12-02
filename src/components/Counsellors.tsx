"use client";
import React, { useEffect } from "react";
import { useFetch } from "@/lib/reactQuery";
import { apiRoutes } from "@/lib/route";
import {
  IAPIResponse,
  ICounsellingSession,
  ICounsellorSearchValue,
} from "@/types";
import { Skeleton } from "./ui/skeleton";
import { Button } from "./ui/button";
import { inter } from "./fonts/fonts";
import Image from "next/image";
import { getImagePath } from "@/lib/getImagePath";
import { Star } from "lucide-react";
import TakaIcon from "./TakaIcon";
import { useRouter } from "next/navigation";
import { keepPreviousData } from "@tanstack/react-query";

type Props = {
  searchValue: ICounsellorSearchValue;
};

function Counsellors({ searchValue }: Props) {
  const router = useRouter();
  const { approach, formattedDate, service, time, searchTrigger, specialist } =
    searchValue;

  const { data, isLoading, refetch, isFetching } = useFetch<
    IAPIResponse<ICounsellingSession>
  >(
    apiRoutes.services.getAllActiveServices,
    {
      limit: 100,
      type: service,
      date: formattedDate,
      time,
      session_approach: approach,
      specialist,
    },
    {
      enabled: false,
      placeholderData: keepPreviousData,
      queryKey: [
        apiRoutes.services.getAllActiveServices,
        {
          limit: 100,
          type: service,
          date: formattedDate,
          time,
          approach,
          specialist,
        },
      ],
    },
  );

  useEffect(() => {
    if (searchTrigger > 0) {
      refetch();
    }
  }, [searchTrigger, refetch]);

  const counsellorServices = (data?.data ?? []) as ICounsellingSession[];

  const handleBookNow = (
    counselorId: string,
    counsellor: {
      name: string;
      avatar: string;
      id: string;
    },
    service_name: string,
    price: string,
  ) => {
    const params = new URLSearchParams({
      service: JSON.stringify({
        name: service_name,
        id: service,
      }),
      price,
      time,
      approach,
      date: formattedDate,
      counsellor: JSON.stringify({
        name: counsellor.name,
        avatar: counsellor.avatar,
        id: counsellor.id,
      }),
    });

    router.push(
      `/services/counselors/${counselorId}/checkout?${params.toString()}`,
    );
  };

  if (isLoading || isFetching) {
    return (
      <div className="px-4 md:px-30 pt-12 pb-35 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="text-[#01292D] flex flex-col justify-between">
            <div>
              <Skeleton className="w-full h-[220px] rounded-lg" />
            </div>
            <div className="mt-6 space-y-2">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-5 w-1/2" />
              <div className="flex justify-between items-center mt-5">
                <div className="flex items-center gap-2">
                  <Skeleton className="h-4 w-4 rounded-full" />
                  <Skeleton className="h-4 w-10" />
                  <Skeleton className="h-4 w-14" />
                </div>
                <Skeleton className="h-7 w-20 rounded-3xl" />
              </div>
            </div>
            <div className="mt-6">
              <Skeleton className="h-11 w-full rounded-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="px-4 md:px-30 pt-12 pb-35 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {counsellorServices.length ? (
        counsellorServices.map((session: ICounsellingSession) => (
          <div
            key={session.id}
            className={`${inter.className} text-[#01292D] size-full`}
          >
            <div className="relative w-full aspect-[4/3] max-h-[282px] overflow-hidden rounded-lg">
              <Image
                src={getImagePath(session?.psychologist?.profile?.avatar ?? "")}
                alt={`Photo of ${session?.psychologist?.profile?.name}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw,
           (max-width: 1024px) 50vw,
           25vw"
                priority={false}
              />
            </div>

            <div className="mt-6">
              <h1 className="text-xl font-semibold">
                {session?.psychologist?.profile?.name}
              </h1>
              <p className="text-lg font-normal">
                {session?.psychologist?.profile?.specialist}
              </p>

              <div className="flex justify-between items-center">
                <div className="flex items-center mt-5 gap-1">
                  <Star size={17} fill="orange" color="orange" />
                  <span className="text-sm font-bold">
                    {session?.psychologist?.average_rating ?? 0}
                  </span>
                  <span className="text-sm font-medium">
                    ({session?.psychologist?.total_reviews})
                  </span>
                </div>

                <div>
                  <p className="bg-[#03464C] text-sm font-semibold text-white px-3.5 py-1 rounded-3xl flex items-center gap-1">
                    <TakaIcon fontSize="18" /> {session?.price}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <Button
                className="w-full bg-[#2BB673] rounded-4xl"
                onClick={() =>
                  handleBookNow(
                    session.id,
                    {
                      name: session?.psychologist?.profile?.name ?? "",
                      avatar: session?.psychologist?.profile?.avatar ?? "",
                      id: session?.psychologist?.id ?? "",
                    },
                    session.type.title,
                    session?.price.toString(),
                  )
                }
              >
                Book Appointment
              </Button>
            </div>
          </div>
        ))
      ) : (
        <p className="col-span-full text-center text-gray-500">
          No counselors found for selected filters.
        </p>
      )}
    </div>
  );
}

export default Counsellors;
