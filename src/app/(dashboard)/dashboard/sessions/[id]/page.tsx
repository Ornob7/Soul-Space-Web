import DashboardAppointments from "@/components/appointments/DashboardAppointments";
import JoinSessionButton from "@/components/appointments/JoinSessionButton";
import { inter } from "@/components/fonts/fonts";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api";
import { apiRoutes } from "@/lib/route";
import {
  IAPIResponse,
  IAppointments,
  IAppointmentStatus,
  ICallType,
  SessionApproach,
} from "@/types";
import { format } from "date-fns";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import React from "react";

type Props = {
  params: Promise<{ id: string }>;
};
async function AppointmentDetails({ params }: Props) {
  const { id } = await params;
  if (!id) return notFound();
  const response = await api
    .get<IAPIResponse<IAppointments>>(
      apiRoutes.appointment.getAllMyAppointments + `/${id}`,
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
  const appointment = response?.data;
  if (!appointment) return notFound();

  const isSessionActive = (
    appointmentDate: string, // "2026-01-07"
    startTime: string, // "15:00"
    endTime: string, // "15:30"
  ) => {
    const now = new Date();

    const start = new Date(`${appointmentDate}T${startTime}`);
    const end = new Date(`${appointmentDate}T${endTime}`);

    return now >= start && now <= end;
  };

  return (
    <section className="py-5 space-y-7">
      <h1 className="text-[26px] font-medium">Upcoming Sessions:</h1>
      <div className="grid md:grid-cols-2 gap-5 md:gap-10">
        <div className="space-y-7">
          <div className="w-full md:w-3/4">
            <DashboardAppointments appointment={appointment} isDetails />
          </div>
          <DetailsCard
            title="Doctor Information"
            data={[
              {
                key: "Phone",
                value:
                  appointment?.service?.psychologist?.profile?.number ?? "",
              },
              {
                key: "Email",
                value: appointment?.service?.psychologist?.email,
                isLowerCase: true,
              },
              {
                key: "Hospital",
                value: "DMC",
              },
            ]}
          />

          <DetailsCard
            title="Service Information"
            data={[
              {
                key: "Address",
                value: appointment?.address,
              },
              {
                key: "Type",
                value: appointment?.counselling_type?.title,
              },
              {
                key: "Method",
                value: appointment?.service?.session_type,
              },
              {
                key: "Approach",
                value: appointment?.service?.session_approach,
              },
              {
                key: "Counsellor",
                value: appointment?.service?.psychologist?.profile?.name,
              },
              {
                key: "Time",
                value: `${appointment?.appointment_start_time} - ${appointment?.appointment_end_time}`,
              },
              {
                key: "Date",
                value: format(
                  new Date(appointment?.appointment_date),
                  "dd MMMM yyyy",
                ),
              },
              {
                key: "Issues",
                value: appointment?.issues?.map((item) => item).join(", "),
              },
            ]}
          />
        </div>
        <div className="space-y-10 lg:space-y-16">
          <div className="flex items-center gap-5">
            <Badge className="py-3 text-base px-12 text-[#2BB673] bg-[#D4F0E3] rounded-4xl">
              {appointment?.status === IAppointmentStatus.CONFIRMED
                ? "Verified"
                : appointment?.status}
            </Badge>
            {appointment?.session_approach &&
              appointment?.session_approach !== SessionApproach.CHAT && (
                <JoinSessionButton
                  isSessionAvailable={isSessionActive(
                    appointment?.appointment_date,
                    appointment?.appointment_start_time,
                    appointment?.appointment_end_time,
                  )}
                  appointmentId={appointment?.id}
                  callee={{
                    id: appointment?.service?.psychologist?.id,
                    name: appointment?.service?.psychologist?.profile?.name,
                    avatar: appointment?.service?.psychologist?.profile?.avatar,
                  }}
                  type={appointment?.session_approach as ICallType}
                />
              )}
          </div>
          <DetailsCard
            title="Patient Information"
            data={[
              {
                key: "Name",
                value: appointment?.name,
              },
              {
                key: "Age",
                value: appointment?.age,
              },
              {
                key: "Gender",
                value: appointment?.gender,
              },
              {
                key: "Number",
                value: appointment?.phone,
              },
              {
                key: "Email",
                value: appointment?.email,
                isLowerCase: true,
              },
              {
                key: "Address",
                value: appointment?.address,
              },
              {
                key: "Type",
                value: appointment?.counselling_type?.title,
              },
              {
                key: "Profession",
                value: appointment?.profession,
              },
              {
                key: "Coverage",
                value: appointment?.corporate_coverage ? "Yes" : "No",
              },
              {
                key: "Approach",
                value: appointment?.session_approach,
              },
              {
                key: "Time",
                value: `${appointment?.appointment_start_time} - ${appointment?.appointment_end_time}`,
              },
              {
                key: "Date",
                value: format(
                  new Date(appointment?.appointment_date),
                  "dd MMMM yyyy",
                ),
              },
              {
                key: "Issues",
                value: appointment?.issues?.map((item) => item).join(", "),
              },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

export default AppointmentDetails;

const DetailsCard = ({
  data,
  title,
}: {
  data: Array<{ key: string; value: string; isLowerCase?: boolean }>;
  title: string;
}) => {
  return (
    <div className="space-y-[14px] px-2.5">
      <h3 className={`${inter.className} font-semibold text-xl`}>{title}</h3>
      <div className="bg-white rounded-2xl px-[14px]">
        {data.map((item) => (
          <p
            key={item.key}
            className={`${inter.className} text-sm flex items-center justify-between not-last:border-b py-[14px]`}
          >
            <span className="font-medium">{item?.key}</span>
            <span
              className={`text-gray-500 ${
                item?.isLowerCase ? "lowercase" : "capitalize"
              }`}
            >
              {item?.value}
            </span>
          </p>
        ))}
      </div>
    </div>
  );
};
