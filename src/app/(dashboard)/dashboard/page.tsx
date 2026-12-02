"use client";
import { useState } from "react";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ChartPieDonut } from "@/components/charts/userPieChart";
import UpcomingSessions from "@/components/UpcomingSessions";
import ReadBlogs from "@/components/ReadBlogs";
import { useAuth } from "@/components/providers/authContext";
import DashboardCourses from "@/components/course/DashboardCourses";

export default function Home() {
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState<string | null>(null);
  const { auth } = useAuth();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchTerm(query);
  };

  // Authenticated dashboard
  return (
    <div className="py-5">
      <div className="flex justify-between items-center">
        <h1 className="text-base font-medium">
          Hello! {auth?.user?.profile?.name}
        </h1>
        <form
          onSubmit={handleSearch}
          className="flex items-center gap-2 w-full max-w-sm"
        >
          <div className="relative w-full">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              size={18}
            />
            <Input
              type="text"
              placeholder="Search..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9 bg-white"
            />
          </div>
          <Button className="bg-[#2BB673]" type="submit" variant="default">
            Search
          </Button>
        </form>
      </div>
      <div className="grid grid-rows-2 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4 mt-10">
        {/* top left */}
        <div className="col-span-1 2xl:col-span-2 row-span-1">
          {/* Upcoming sessions */}

          <UpcomingSessions searchTerm={searchTerm} />

          {/* Overview */}
          <div className="mt-7">
            <ChartPieDonut userId={auth?.user?.id || ""} />
          </div>
        </div>
        {/* top right */}
        <div className="col-span-1 lg:col-span-2 row-span-1">
          <h1 className="text-[22px] font-medium mb-2">Read blogs</h1>
          <ReadBlogs searchTerm={searchTerm} />
        </div>
        {/* bottom */}
        <div className="col-span-1 md:col-span-2 lg:col-span-3 2xl:col-span-4">
          <h3 className="text-[22px] font-medium mb-2.5">Enrolled Courses</h3>
          <DashboardCourses searchTerm={searchTerm} />
        </div>
      </div>
    </div>
  );
}
