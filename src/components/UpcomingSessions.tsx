import { CircleSmall, Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useFetch } from "@/lib/reactQuery";
import { apiRoutes } from "@/lib/route";
import { IAPIResponse, IAppointments, IAppointmentStatus } from "@/types";
import { Skeleton } from "./ui/skeleton";
import { getImagePath } from "@/lib/getImagePath";
import { format } from "date-fns";

type Props = {
  searchTerm?: string | null;
};
const UpcomingSessions = ({ searchTerm }: Props) => {
  const { data, isLoading } = useFetch<IAPIResponse<IAppointments[]>>(
    apiRoutes.appointment.getAllMyAppointments,
    {
      is_upcoming: true,
      status: IAppointmentStatus.CONFIRMED,
      searchTerm: searchTerm,
    },
  );
  if (isLoading) {
    return (
      <div>
        <h1 className="text-[22px] font-medium">Upcoming Sessions:</h1>
        <div className="space-y-3">
          {[1, 2, 3].map((_, index) => (
            <AppointmentCardSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }
  const upcomingAppointments = data?.data ?? [];
  return (
    <div className="">
      <h1 className="text-[22px] font-medium">Upcoming Sessions:</h1>
      {upcomingAppointments?.length > 0 ? (
        <div className="space-y-3">
          {upcomingAppointments?.map((appointment: IAppointments) => (
            <div
              key={appointment.id}
              className="flex justify-between mt-2.5 border-1 border-gray-200 bg-white rounded-md p-4"
            >
              {/* avatar and name */}
              <div>
                <div className="flex gap-1.5 items-center">
                  <Avatar>
                    <AvatarImage
                      className="object-cover"
                      src={getImagePath(
                        appointment?.service?.psychologist?.profile?.avatar ??
                          "",
                      )}
                      alt={
                        appointment?.service?.psychologist?.profile?.name ?? ""
                      }
                    />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                  <div>
                    {/* fetch and show name + designation here */}
                    <p className="text-[9px] font-medium capitalize">
                      {appointment?.service?.psychologist?.profile?.name}
                    </p>
                    <p className="text-[8px] font-medium text-muted-foreground">
                      {appointment?.service?.psychologist?.profile?.specialist}
                    </p>
                  </div>
                </div>
                <div className="flex items-center mt-3.5">
                  <CircleSmall fill="#2BB673" color="#2BB673" />
                  {/* fetch and display date here */}
                  <p className="text-[9px] font-medium text-muted-foreground">
                    Time: {appointment?.appointment_start_time} on{" "}
                    {format(
                      new Date(appointment?.appointment_date),
                      "dd MMM yyyy",
                    )}
                  </p>
                </div>
              </div>
              {/* Star */}
              <div className="flex flex-col items-center">
                <Star fill="#FEBC2F" color="#FEBC2F" />
                {/* fetch and display rating here */}
                <p className="text-[11px] font-medium">
                  {appointment?.service?.psychologist?.average_rating}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-[#01292D] text-[16px] font-semibold mt-2.5">
          No Upcoming Sessions
        </p>
      )}
    </div>
  );
};

export default UpcomingSessions;

const AppointmentCardSkeleton = () => {
  return (
    <div className="flex justify-between mt-2.5 border border-gray-200 bg-white rounded-md p-4">
      {/* Left: Avatar + info */}
      <div className="space-y-3">
        <div className="flex gap-1.5 items-center">
          {/* Avatar */}
          <Skeleton className="h-8 w-8 rounded-full" />

          {/* Name & designation */}
          <div className="space-y-1">
            <Skeleton className="h-[9px] w-28" />
            <Skeleton className="h-[8px] w-20" />
          </div>
        </div>

        {/* Time row */}
        <div className="flex items-center gap-1.5">
          <Skeleton className="h-2 w-2 rounded-full" />
          <Skeleton className="h-[9px] w-40" />
        </div>
      </div>

      {/* Right: Rating */}
      <div className="flex flex-col items-center gap-1">
        {/* Star */}
        <Skeleton className="h-4 w-4 rounded-sm" />
        {/* Rating number */}
        <Skeleton className="h-[11px] w-6" />
      </div>
    </div>
  );
};
