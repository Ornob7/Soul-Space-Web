import React from "react";
import DashboardPreviousAppointments from "@/components/appointments/DashboardPreviousAppointments";
import { api } from "@/lib/api";
import { IAPIResponse, IAppointments, IAppointmentStatus } from "@/types";
import { apiRoutes } from "@/lib/route";
import DashboardAppointments from "@/components/appointments/DashboardAppointments";
import { cookies } from "next/headers";

const Sessions = async () => {
  const data = await api
    .get<IAPIResponse<IAppointments[]>>(
      apiRoutes.appointment.getAllMyAppointments,
      {
        params: { is_upcoming: true, status: IAppointmentStatus.CONFIRMED },
        headers: {
          Authorization: `Bearer ${
            (await cookies()).get("accessToken")?.value
          }`,
        },
      }
    )
    .then((res) => res.data)
    .catch((err) => console.log(err));

  const upcomingAppointments = data?.data ?? [];

  return (
    <section>
      <h1 className="text-[26px] font-medium mb-7">Upcoming Sessions:</h1>
      {upcomingAppointments?.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {upcomingAppointments?.map((appointment: IAppointments) => (
            <DashboardAppointments
              key={appointment.id}
              appointment={appointment}
              isUpcoming
            />
          ))}
        </div>
      ) : (
        <div className="w-full h-full flex justify-center items-center">
          <p>Upcoming Sessions Not founds</p>
        </div>
      )}
      <DashboardPreviousAppointments />
    </section>
  );
};

export default Sessions;
