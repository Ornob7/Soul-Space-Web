"use client";

import Image from "next/image";
import { Card, CardContent, CardFooter, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { apiRoutes } from "@/lib/route";
import { useLoadMore } from "@/lib/reactQuery";
import {
  IAppointmentReference,
  ICourseReference,
  IPayment,
  PaymentType,
} from "@/types";
import { Skeleton } from "./ui/skeleton";
import { getImagePath } from "@/lib/getImagePath";
import { Button } from "./ui/button";

const TransactionsList = ({ title }: { title: string }) => {
  const {
    data,
    isLoading,
    isFetching,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useLoadMore<IPayment[]>(apiRoutes.payments.getAllMyPayments);

  if (isLoading || isFetching) return <SkeletonCard />;
  const list = data?.pages.flatMap((page) => page.data ?? []) ?? [];
  return (
    <div>
      <h1 className="text-lg font-medium mb-6">{title}</h1>
      <div className="flex flex-col gap-2 mb-3">
        {list.map((item) => {
          const isAppointment = item?.type === PaymentType.APPOINTMENT;

          return (
            <Card
              key={item.id}
              className="flex-row items-center justify-between gap-4 p-4"
            >
              <div className="w-12 h-12 rounded-sm relative overflow-hidden">
                <Image
                  src={getImagePath(
                    isAppointment
                      ? ((item?.reference as IAppointmentReference)?.service
                          ?.psychologist?.profile?.avatar ?? "")
                      : ((item?.reference as ICourseReference)?.instructor
                          ?.profile?.avatar ?? ""),
                  )}
                  alt={
                    isAppointment
                      ? ((item?.reference as IAppointmentReference)?.service
                          ?.psychologist?.profile?.name ?? "")
                      : (item?.reference as ICourseReference)?.instructor
                          ?.profile?.name
                  }
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="flex-1 p-0">
                <CardTitle className="text-sm font-medium capitalize">
                  {isAppointment
                    ? "Booked Appointment"
                    : (item?.reference as ICourseReference)?.title}
                </CardTitle>
                <Badge variant="secondary" className="capitalize">
                  {isAppointment
                    ? ((item?.reference as IAppointmentReference)?.service
                        ?.psychologist?.profile?.name ?? "")
                    : (item?.reference as ICourseReference)?.instructor?.profile
                        ?.name}
                </Badge>
              </CardContent>

              <CardFooter className="p-0">{+item?.amount / 1000}k</CardFooter>
            </Card>
          );
        })}
        {isFetchingNextPage && <SkeletonCard />}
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
    </div>
  );
};

export default TransactionsList;

const SkeletonCard = () => {
  return (
    <div>
      {Array.from({ length: 5 }).map((_, i) => (
        <Card
          key={i}
          className="flex-row items-center justify-between gap-4 p-4 animate-pulse"
        >
          {/* Image Skeleton */}
          <div className="w-12 h-12 rounded-sm overflow-hidden bg-gray-200">
            <Skeleton className="w-full h-full" />
          </div>

          {/* Content Skeleton */}
          <CardContent className="flex-1 p-0 space-y-2">
            <Skeleton className="h-4 w-3/4 rounded" />
            <Skeleton className="h-3 w-1/4 rounded" />
          </CardContent>

          {/* Footer Skeleton */}
          <CardFooter className="p-0">
            <Skeleton className="h-4 w-12 rounded" />
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};
