import React from "react";
import { useLoadMore } from "@/lib/reactQuery";
import { IAppointments } from "@/types";
import { apiRoutes } from "@/lib/route";
import DashboardAppointmentsSkeletonCard from "./DashboardAppointmentsSkeletonCard";
import { Button } from "../ui/button";
import DashboardAppointments from "./DashboardAppointments";

type Props = {
  searchTerm: string | null;
};
function PreviousAppointments({ searchTerm }: Props) {
  const {
    data,
    isLoading,
    isFetching,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useLoadMore<IAppointments[]>(apiRoutes.appointment.getAllMyAppointments, {
    is_previous: true,
    searchTerm: searchTerm,
  });

  if (isLoading || isFetching) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 mt-5">
        <DashboardAppointmentsSkeletonCard />
        <DashboardAppointmentsSkeletonCard />
        <DashboardAppointmentsSkeletonCard />
      </div>
    );
  }

  const appointments = data?.pages?.flatMap((page) => page.data ?? []) ?? [];

  if (!appointments?.length) {
    return (
      <div className="w-full h-full flex justify-center items-center">
        <p>Previous Sessions Not founds</p>
      </div>
    );
  }
  return (
    <div className="pb-5">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5 my-5">
        {appointments?.map((appointment: IAppointments) => (
          <DashboardAppointments
            key={appointment?.id}
            appointment={appointment}
          />
        ))}
        {isFetchingNextPage && (
          <>
            <DashboardAppointmentsSkeletonCard />
            <DashboardAppointmentsSkeletonCard />
            <DashboardAppointmentsSkeletonCard />
          </>
        )}
      </div>
      {hasNextPage && (
        <div className="flex items-center gap-2 justify-center mt-3">
          <Button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="text-xs py-2 h-max w-max"
            variant={"outline"}
          >
            See More
          </Button>
        </div>
      )}
    </div>
  );
}

export default PreviousAppointments;
