"use client";
import * as React from "react";
import { useSearchParams } from "next/navigation";
import { grotesk } from "@/components/fonts/fonts";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronDownIcon, Minus } from "lucide-react";
import Link from "next/link";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import SelectCounsellingType from "@/components/SelectCounsellingType";
import SelectTimeSlot from "@/components/SelectTimeSlot";
import Counsellors from "@/components/Counsellors";
import { ICounsellorSearchValue } from "@/types";
import toast from "react-hot-toast";
import SelectPsychologistSpecialist from "@/components/SelectPsychologistSpecialist";
import { format } from "date-fns";

const CounselorPage = () => {
  const defaultServiceType = useSearchParams().get("type");
  const specialist = decodeURIComponent(
    useSearchParams().get("specialist") ?? "",
  );

  const [searchValue, setSearchValue] = React.useState<ICounsellorSearchValue>({
    date: new Date(),
    formattedDate: format(new Date(), "yyyy-MM-dd"),
    specialist,
    service: defaultServiceType || "",
    approach: "",
    time: "",
    searchTrigger: 0,
  });

  const [open, setOpen] = React.useState(false);

  const handleSearch = (name: keyof ICounsellorSearchValue, value: any) => {
    setSearchValue((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section className="bg-white text-[#01292D]">
      <div className="px-4 md:px-30 pt-35">
        {/* Breadcrumb */}
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink className="hover:text-green-400" asChild>
                <Link href="/services">1. Service</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <Minus />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage className="text-[#22915C] hover:text-green-400">
                2. Counselor
              </BreadcrumbPage>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <Minus />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage className="text-muted-foreground">
                3. Payment & Confirm
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className={`${grotesk.className} mt-12 text-5xl font-semibold`}>
          Choose Your Counselor
        </h1>

        <div className="flex gap-6 md:gap-15">
          {/* Left Filters */}
          <div className="mt-12 space-y-4 w-8/12 px-6 py-8">
            {/* Type */}
            <SelectPsychologistSpecialist
              onValueChange={(value) => handleSearch("specialist", value)}
              initialValue={searchValue?.specialist}
            />

            {/* Date */}
            <div>
              <Label className="text-gray-600 mb-1">Choose Date</Label>
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between font-normal"
                  >
                    {searchValue?.formattedDate ?? "Select date"}
                    <ChevronDownIcon />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-auto overflow-hidden p-0"
                  align="start"
                >
                  <Calendar
                    mode="single"
                    disabled={(date) => {
                      const today = new Date();
                      today.setHours(0, 0, 0, 0);

                      return date < today;
                    }}
                    selected={searchValue.date}
                    captionLayout="dropdown"
                    onSelect={(date) => {
                      handleSearch("date", date);
                      if (date)
                        handleSearch(
                          "formattedDate",
                          format(date, "yyyy-MM-dd"),
                        );
                      setOpen(false);
                    }}
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Time Slot */}
            <SelectTimeSlot
              onValueChange={(value) => handleSearch("time", value)}
              counsellingTypeId={searchValue.service}
              initialValue={searchValue.time}
              date={searchValue.formattedDate}
            />
          </div>

          {/* Right Filters */}
          <div className="w-4/12 space-y-4 mt-12">
            <SelectCounsellingType
              onValueChange={(value) => handleSearch("service", value)}
              initialValue={defaultServiceType || ""}
            />

            <div>
              <Label className="text-gray-600 mb-1">Approach</Label>
              <Select
                onValueChange={(value) => handleSearch("approach", value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Choose Approach" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="chat">Chat</SelectItem>
                    <SelectItem value="audio">Audio</SelectItem>
                    <SelectItem value="video">Video</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Search Button */}
            <Button
              className="bg-[#2BB673] rounded-4xl text-lg font-semibold py-3 w-full"
              onClick={() => {
                const missingFields: string[] = [];

                if (!searchValue.service) missingFields.push("Service");
                if (!searchValue.date) missingFields.push("Date");
                if (!searchValue.time) missingFields.push("Time");
                if (!searchValue.approach) missingFields.push("Approach");

                if (missingFields.length > 0) {
                  toast.error(`Please fill: ${missingFields.join(", ")}`);
                  return;
                }

                setSearchValue((prev) => ({
                  ...prev,
                  searchTrigger: prev.searchTrigger + 1,
                }));
              }}
            >
              Search Counselor
            </Button>
          </div>
        </div>
      </div>

      {/* Counselor List */}
      <Counsellors searchValue={searchValue} />
    </section>
  );
};

export default CounselorPage;
