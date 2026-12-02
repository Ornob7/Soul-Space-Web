import React from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFetch } from "@/lib/reactQuery";
import { apiRoutes } from "@/lib/route";
import { Skeleton } from "./ui/skeleton";
import { IAPIResponse } from "@/types";
type Props = {
  onValueChange: (value: string) => void;
  initialValue?: string;
};
function SelectPsychologistSpecialist({ onValueChange, initialValue }: Props) {
  const { data, isLoading } = useFetch<IAPIResponse<{ specialist: string }[]>>(
    apiRoutes.auth.specialtiesPsychologists
  );
  if (isLoading) {
    return (
      <div className="space-y-1">
        <Skeleton className="w-1/2 h-5" />
        <Skeleton className="w-full h-8" />
      </div>
    );
  }
  const specialists = data?.data ?? [];
  return (
    <div>
      <Label className="text-gray-600 mb-1">*Type</Label>
      <Select
        defaultValue={initialValue}
        onValueChange={(value) => onValueChange(value)}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select One" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Counselor</SelectLabel>
            {specialists.map((types) => {
              return (
                <SelectItem
                  key={types.specialist}
                  value={types.specialist?.toLowerCase()}
                >
                  {types.specialist}
                </SelectItem>
              );
            })}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

export default SelectPsychologistSpecialist;
