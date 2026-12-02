import React from "react";
import { grotesk, inter } from "./fonts/fonts";
import impact from "../../public/impact.png";
import Image from "next/image";
import { IAboutFifthSection } from "@/types";

type Props = {
  aboutFifthSection: IAboutFifthSection["value"];
};
const AboutImpact = ({ aboutFifthSection }: Props) => {
  return (
    <div className="container section-space">
      {/* container */}
      <div className="grid md:grid-cols-2 items-center gap-10 sm:gap-16 xl:gap-20">
        {/* left texts */}
        <div className="space-y-6 order-2 md:order-1">
          <p className="px-3 py-1 w-max rounded-full text-base font-medium bg-[#CCEDEE99] text-[#245E94] ">
            Our Mission
          </p>
          <h1
            className={`${grotesk.className} text-4xl lg:text-7xl font-semibold text-[#01292D]`}
          >
            {aboutFifthSection?.title}
          </h1>
          <p
            className={`${inter.className} text-lg font-normal text-[#01292D]`}
          >
            {aboutFifthSection?.description}
          </p>
          {/* bottom numbers div */}
          <div className="flex gap-2 flex-col sm:flex-row justify-between">
            {/* left */}
            <div className="w-full sm:w-5/12 text-center sm:text-left">
              <h1
                className={`${grotesk.className} text-center sm:text-left about-heading text-transparent bg-clip-text bg-[linear-gradient(to_right,_#2BB673,_#01292D)]`}
              >
                {aboutFifthSection?.sessionsDelivered}
              </h1>
              <h4 className="text-lg font-medium text-black">
                Sessions Delivered
              </h4>
              <p className="text-sm font-light text-[#01292D]">
                Guiding individuals through confidential and supportive
                counseling.
              </p>
            </div>
            {/* separator */}
            <div className="h-1 sm:h-46 border-b sm:border-b-0 sm:border-1 border-gray-300"></div>
            {/* right */}
            <div className="w-full sm:w-5/12 text-center sm:text-left">
              <h1
                className={`${grotesk.className} text-center sm:text-left about-heading text-transparent bg-clip-text bg-[linear-gradient(to_right,_#2BB673,_#01292D)]`}
              >
                {aboutFifthSection?.companiesSupported}
              </h1>
              <h4 className="text-lg font-medium text-black">
                Companies Supported
              </h4>
              <p className="text-sm font-light text-[#01292D]">
                Helping organizations create a culture of mental wellbeing.
              </p>
            </div>
          </div>
        </div>
        {/* image */}
        <div className="w-full h-[300px] sm:h-[600px] rounded-xl overflow-hidden relative order-1 md:order-2">
          <Image src={impact} className="object-cover" fill alt="impact" />
        </div>
      </div>
    </div>
  );
};

export default AboutImpact;
