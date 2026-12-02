"use client";

import React from "react";
import { grotesk, inter } from "../fonts/fonts";
import Image from "next/image";
import { useFetch } from "@/lib/reactQuery";
import { apiRoutes } from "@/lib/route";
import { IAboutImpact, IAPIResponse } from "@/types";
import impact from "../../../public/impact.png";
import { ImpactSectionSkeleton } from "./ImpactSectionSkeleton";
import { getImagePath } from "@/lib/getImagePath";

function OurImpact() {
  const { data, isLoading } = useFetch<IAPIResponse<IAboutImpact>>(
    `${apiRoutes.landingPage.about}/about`,
  );

  if (isLoading) return <ImpactSectionSkeleton />;
  const impactData = data?.data?.value || {
    Companies_Supported: "0",
    description: ` We are proud of the difference Soul Space has made by supporting
            employees and organizations worldwide. With trusted counseling,
            engaging tools, and ongoing care, we continue to help people build
            stronger minds and healthier workplaces every day.`,
    images: "",
    Sessions_Delivered: "0",
    title: "Our Impact So Far",
    vision: "Our Mission",
  };
  return (
    <div className="px-4 py-28 xl:px-30">
      {/* container */}
      <div className="flex flex-col md:flex-row gap-5">
        {/* left texts */}
        <div className="space-y-6 md:w-1/2">
          <p className="px-3 py-1 w-max rounded-full text-base font-medium bg-[#CCEDEE99] text-[#245E94] ">
            {impactData?.vision}
          </p>
          <h1
            className={`${grotesk.className} text-4xl lg:text-7xl font-semibold text-[#01292D]`}
          >
            {impactData?.title}
          </h1>
          <p
            className={`${inter.className} text-lg font-normal text-[#01292D]`}
          >
            {impactData?.description}
          </p>
          {/* bottom numbers div */}
          <div className="flex space-x-2 justify-between">
            {/* left */}
            <div className="w-5/12">
              <h1
                className={`${grotesk.className} text-left about-heading text-transparent bg-clip-text bg-[linear-gradient(to_right,_#2BB673,_#01292D)]`}
              >
                {impactData?.Sessions_Delivered}
              </h1>
              <h4 className="text-lg font-medium text-black">
                Sessions Delivered
              </h4>
              <p className="w-10/12 text-sm font-light text-[#01292D]">
                Guiding individuals through confidential and supportive
                counseling.
              </p>
            </div>
            {/* separator */}
            <div className="h-46 border-1 border-gray-300"></div>
            {/* right */}
            <div className="w-5/12">
              <h1
                className={`${grotesk.className} text-left about-heading text-transparent bg-clip-text bg-[linear-gradient(to_right,_#2BB673,_#01292D)]`}
              >
                {impactData?.Companies_Supported}
              </h1>
              <h4 className="text-lg font-medium text-black">
                Companies Supported
              </h4>
              <p className="w-10/12 text-sm font-light text-[#01292D]">
                Helping organizations create a culture of mental wellbeing.
              </p>
            </div>
          </div>
        </div>
        {/* image */}
        <div className="md:w-1/2">
          <Image
            src={
              impactData?.images?.startsWith("https")
                ? getImagePath(impactData?.images)
                : impact
            }
            alt="impact"
          />
        </div>
      </div>
    </div>
  );
}

export default OurImpact;
