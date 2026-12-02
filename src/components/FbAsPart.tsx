"use client";

import React from "react";
import { grotesk } from "./fonts/fonts";
import Link from "next/link";
import { Button } from "./ui/button";
import { CircleCheck, MoveUpRight } from "lucide-react";
import { IBusinessThirdSection } from "@/types";

type Props = {
  sectionData: IBusinessThirdSection["value"];
};
const FbAsPart = ({ sectionData }: Props) => {
  return (
    <div className="container section-space text-[#01292D] flex flex-col md:flex-row justify-between gap-10">
      <div className="w-full md:w-1/2 xl:w-1/4">
        <h1
          className={`${grotesk.className} text-4xl sm:text-5xl lg:text-6xl font-semibold`}
        >
          {sectionData.title}
        </h1>
        <Link href="#">
          <Button className="rounded-3xl mt-8 h-12 bg-[#2BB673] shadow-[inset_0_-2px_1px_0_rgba(0,0,0,0.2)] text-white text-base font-semibold px-1.5 pl-4 flex items-center">
            Apply Now
            <span className="ml-2 flex items-center justify-center w-9 h-9 bg-white rounded-full">
              <MoveUpRight color="black" />
            </span>
          </Button>
        </Link>
      </div>
      {/* right list */}
      <div className="w-full md:w-1/2 xl:flex-1 max-w-4xl text-xs md:text-base">
        <ol className="space-y-3">
          {sectionData.statements.map((item, index) => (
            <li key={index} className="flex items-start gap-2">
              <CircleCheck className="text-green-600 mt-1 flex-shrink-0" />
              <span>{item.statement}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default FbAsPart;
