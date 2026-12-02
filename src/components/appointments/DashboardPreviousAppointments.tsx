"use client";
import { Search, Settings2 } from "lucide-react";
import React, { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import PreviousAppointments from "./PreviousAppointments";

function DashboardPreviousAppointments() {
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState<string | null>(null);
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // prevent page reload
    setSearchTerm(query);
  };

  return (
    <div className="mt-11">
      <div className="flex justify-between">
        <h3 className="text-[26px] font-medium">Previous Sessions:</h3>

        <form
          onSubmit={handleSearch}
          className="flex items-center gap-2 w-full max-w-sm"
        >
          <div className="relative w-full">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              size={18}
              onClick={() => setSearchTerm(query)}
            />
            <Input
              type="text"
              placeholder="Search..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9 rounded-full bg-[#E0EBE8]"
            />
          </div>
          <Button
            className="bg-[##E0EBE8] hover:bg-gray-500/30 rounded-full"
            type="submit"
            variant="default"
          >
            <Settings2 color="#04575F" />
          </Button>
        </form>
      </div>

      <PreviousAppointments searchTerm={searchTerm} />
    </div>
  );
}

export default DashboardPreviousAppointments;
