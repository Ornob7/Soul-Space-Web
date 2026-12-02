import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";
import { MoveUpRight } from "lucide-react";
import TeamsPage from "./TeamCards";
import { grotesk } from "./fonts/fonts";

const DevelopedByProfessionals = () => {
  return (
    <div className="bg-[linear-gradient(to_top,_#ffffff,_#D4F0E3)] section-space -mt-4">
      {/* Container */}
      <div className="container space-y-12">
        {/* heading */}
        <div className="space-y-4">
          <h1
            className={`${grotesk.className} max-w-2xl text-4xl md:text-5xl font-semibold text-[#01292D]`}
          >
            Developed by world-class medical professionals
          </h1>
          <div className=" flex flex-col md:flex-row justify-between items-center gap-5">
            <p className="text-base font-normal text-[#01292D] max-w-2xl">
              Dedicated professionals committed to your mental well-being.
            </p>
            <Link href="/services/counselors">
              <Button className="group rounded-3xl h-12 bg-white  shadow-[inset_0_-2px_1px_0_rgba(0,0,0,0.2)] text-[#023439] hover:bg-[#2BB673] hover:text-white text-base font-semibold px-1.5 pl-4 flex items-center">
                Book an Appointment now
                <span className="ml-2 flex items-center justify-center w-9 h-9 bg-[#2BB673] text-white group-hover:bg-white group-hover:text-[#023439] rounded-full">
                  <MoveUpRight />
                </span>
              </Button>
            </Link>
          </div>
        </div>
        {/* team cards */}
        <TeamsPage />
      </div>
    </div>
  );
};

export default DevelopedByProfessionals;
