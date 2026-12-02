"use client";
import { getImagePath } from "@/lib/getImagePath";
import { IAppointments, SessionApproach } from "@/types";
import Image from "next/image";
import React from "react";
import { inter } from "../fonts/fonts";
import { Calendar, Clock } from "lucide-react";
import { format } from "date-fns";
import TakaIcon from "../TakaIcon";
import { Button } from "../ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  appointment: IAppointments;
  isUpcoming?: boolean;
  isDetails?: boolean;
};
function DashboardAppointments({
  appointment,
  isUpcoming = false,
  isDetails = false,
}: Props) {
  const receiver = {
    profile: {
      avatar: appointment?.service?.psychologist?.profile?.avatar ?? "",
      name: appointment?.service?.psychologist?.profile?.name ?? "",
    },
    is_online: appointment?.service?.psychologist?.is_online,
  };
  const isChat = appointment.session_approach === SessionApproach.CHAT;

  return (
    <div className="p-2">
      <div className="flex gap-2.5">
        <div className="w-[145px] h-[128px] relative rounded-xl">
          <Image
            fill
            src={getImagePath(
              appointment?.service?.psychologist?.profile?.avatar ?? "",
            )}
            className="object-cover rounded-xl"
            alt="avatar"
          />
        </div>
        <div className={` ${inter.className} space-y-2.5`}>
          {/* Badge */}
          <p
            className={cn(
              " dark:bg-gray-400/20 text-[#2BB673] py-1 px-3.5 inline-block rounded-2xl",
              appointment?.service?.psychologist?.is_online
                ? "bg-[#EAF8F1] text-[#2BB673]"
                : "bg-red-100/80 text-red-500",
            )}
          >
            {appointment?.service?.psychologist?.is_online
              ? "Online"
              : "Offline"}
          </p>
          {/* Name */}
          <h3 className="text-base font-semibold text-[#2E2E2E] dark:text-gray-400">
            {appointment?.service?.psychologist?.profile?.name}
          </h3>
          {/* time */}
          <p className="flex items-center text-sm font-medium gap-1 text-[#6B7280]">
            <Clock color="#2BB673" size={16} />
            {appointment?.appointment_start_time} -{" "}
            {appointment?.appointment_end_time}
          </p>
          {/* Date */}
          <p className="flex items-center text-sm font-medium gap-1 text-[#6B7280]">
            <Calendar color="#2BB673" size={16} />
            {format(new Date(appointment?.appointment_date), "dd MMMM yyyy")}
          </p>
          {/* fee */}
          <p className="flex items-center text-sm font-medium gap-1 text-[#6B7280]">
            <TakaIcon color={"#2BB673"} fontWeight="normal" />
            {appointment?.appointment_price}
          </p>
        </div>
      </div>
      {(isUpcoming || isDetails) && (
        <div className="grid sm:grid-cols-2 mt-5 gap-2.5">
          {isDetails ? (
            <Link
              href={`/dashboard/profile/${appointment?.service?.psychologist?.id}`}
            >
              <Button className="py-3 px-12 bg-[#2BB673] hover:bg-[#01292D]">
                View Profile
              </Button>
            </Link>
          ) : (
            <Link
              href={`/dashboard/sessions/${appointment?.id}`}
              className={cn(!isChat && "col-span-2")}
            >
              <Button className="w-full py-3 px-12 bg-[#2BB673] hover:bg-[#01292D]">
                View Details
              </Button>
            </Link>
          )}
          {isChat && (
            <Link
              href={`/dashboard/chats/${
                appointment?.service?.psychologist?.id
              }?receiver=${encodeURIComponent(JSON.stringify(receiver))}`}
            >
              <Button className="py-3 px-12 bg-[#F1F5F9] dark:bg-white/70 dark:text-black hover:bg-[#01292D] text-[2E2E2E] hover:text-white">
                Message
              </Button>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

export default DashboardAppointments;
