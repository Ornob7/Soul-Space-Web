"use client";

import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardAppointmentsSkeletonCard() {
  return (
    <div className="p-2.5">
      <div className="flex gap-2.5">
        {/* Avatar */}
        <div className="w-[145px] h-[128px] relative">
          <Skeleton className="w-full h-full rounded-xl" />
        </div>
        {/* Details */}
        <div className="flex-1 space-y-2.5">
          {/* Badge */}
          <Skeleton className="w-24 h-6 rounded-full" />
          {/* Name */}
          <Skeleton className="w-32 h-5 rounded-md" />
          {/* Time */}
          <Skeleton className="w-40 h-4 rounded-md" />
          {/* Date */}
          <Skeleton className="w-32 h-4 rounded-md" />
          {/* Fee */}
          <Skeleton className="w-20 h-4 rounded-md" />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-evenly mt-5 gap-2.5">
        <Skeleton className="py-3 px-12 rounded-lg" />
        <Skeleton className="py-3 px-12 rounded-lg" />
      </div>
    </div>
  );
}
