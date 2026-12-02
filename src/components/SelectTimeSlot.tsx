"use client";

import React from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFetch } from "@/lib/reactQuery";
import { apiRoutes } from "@/lib/route";
import { Skeleton } from "./ui/skeleton";
import { IAPIResponse, ITimeSlot } from "@/types";
type Props = {
  onValueChange: (value: string) => void;
  date: string;
  initialValue?: string;
  counsellingTypeId: string;
};
function SelectTimeSlot({
  onValueChange,
  initialValue,
  date,
  counsellingTypeId,
}: Props) {
  const url = `${apiRoutes.availabilities.getTimeSlotByDate}/${date}`;
  const { data, isLoading } = useFetch<IAPIResponse<ITimeSlot[]>>(
    url,
    {
      counselling_type_id: counsellingTypeId,
    },
    {
      enabled: !!date && !!counsellingTypeId,
      queryKey: [url, { counselling_type_id: counsellingTypeId }],
    }
  );
  if (isLoading) {
    return (
      <div className="space-y-1">
        <Skeleton className="w-1/2 h-5" />
        <Skeleton className="w-full h-8" />
      </div>
    );
  }
  const timeSlots = data?.data ?? [];
  return (
    <div>
      <Label className="text-gray-600 mb-1">*Time-Slot</Label>
      <Select
        defaultValue={initialValue}
        onValueChange={(value) => onValueChange(value)}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Choose Time Slot" />
        </SelectTrigger>
        <SelectContent>
          {timeSlots.map((timeSlot: ITimeSlot) => {
            return (
              <SelectItem key={timeSlot.id} value={timeSlot.start_time}>
                {timeSlot.start_time} - {timeSlot.end_time}
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>
    </div>
  );
}

export default SelectTimeSlot;
