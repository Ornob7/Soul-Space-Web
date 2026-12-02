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
import { IAPIResponse, ICounsellingService } from "@/types";
type Props = {
  onValueChange: (value: string) => void;
  initialValue?: string;
};
function SelectCounsellingType({ onValueChange, initialValue }: Props) {
  const { data, isLoading } = useFetch<IAPIResponse<ICounsellingService[]>>(
    apiRoutes.counsellingTypes.getAllActiveCounsellingTypes,
    {
      sortOrder: "ASC",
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
  const counsellingTypes = data?.data ?? [];
  return (
    <div>
      <Label className="text-gray-600 mb-1">*Service Name</Label>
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
            {counsellingTypes.map((types: ICounsellingService) => {
              return (
                <SelectItem key={types.id} value={types.id}>
                  {types.title}
                </SelectItem>
              );
            })}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

export default SelectCounsellingType;
