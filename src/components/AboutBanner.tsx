"use client";

import React from "react";
import { grotesk, inter } from "./fonts/fonts";
import aboutbg from "../../public/aboutbg.png";
import Image from "next/image";
import { IAboutBanner } from "@/types";
import { getImagePath } from "@/lib/getImagePath";

type Props = {
  aboutBanner: IAboutBanner["value"];
};
const AboutBanner = ({ aboutBanner }: Props) => {
  return (
    <div className="relative w-full h-screen bg-[#01292D] overflow-hidden">
      {/* Background effect - kept intact */}
      <div className="absolute inset-0 z-10">
        <Image className="opacity-20" src={aboutbg} alt="bg" priority />
      </div>

      {/* 5 Floating Images - properly positioned */}
      <div className="absolute inset-0 mt-24 md:mt-20 z-20 pointer-events-none">
        {/* Image 1 - Top Left */}
        <div className="absolute top-[10%] -left-[2%] md:top-[15%] md:-left-[1%]">
          <Image
            src={getImagePath(aboutBanner?.image1)}
            alt="Decorative"
            className="w-24 md:w-32 lg:w-58 xl:w-58 rounded-2xl opacity-90"
            width={232}
            height={232}
          />
        </div>

        {/* Image 2 - Middle Left */}
        <div className="absolute top-[40%] left-[2%] sm:top-[45%] md:top-[60%] md:left-[5%] lg:left-[8%]">
          <Image
            src={getImagePath(aboutBanner?.image2)}
            alt="Decorative"
            className="w-26 sm:w-34 md:w-46 lg:w-58 xl:w-58 rounded-2xl opacity-90"
            width={232}
            height={232}
          />
        </div>

        {/* Image 3 - Bottom middle */}
        <div className="absolute bottom-[15%] left-[18%] sm:left-[25%] md:-bottom-[2%] md:left-[40%]">
          <Image
            src={getImagePath(aboutBanner?.image3)}
            alt="Decorative"
            className="w-38 md:w-46 lg:w-64 xl:w-64 rounded-2xl opacity-90 rotate-[3deg]"
            width={256}
            height={256}
          />
        </div>

        {/* Image 4 - Top Right */}
        <div className="absolute top-[12%] -right-[2%] md:top-[18%] md:-right-[1%]">
          <Image
            src={getImagePath(aboutBanner?.image4)}
            alt="Decorative"
            className="w-24 sm:w-32 md:w-38 lg:w-62 xl:w-62 rounded-2xl opacity-90"
            width={248}
            height={248}
          />
        </div>

        {/* Image 5 - Bottom Right */}
        <div className="absolute bottom-[18%] right-[6%] md:bottom-[10%] md:right-[10%] lg:right-[6%] 2xl:right-[10%]">
          <Image
            src={getImagePath(aboutBanner?.image5)}
            alt="Decorative"
            className="w-28 sm:w-38 md:w-46 lg:w-64 xl:w-64 rounded-2xl opacity-90"
            width={256}
            height={256}
          />
        </div>
      </div>

      {/* Heading texts - adjusted positioning */}
      <div className="absolute z-30 top-[42%] md:top-1/3 xl:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white w-6/12 md:w-8/12 lg:w-7/12 xl:w-6/12 text-center">
        <h1
          className={`${grotesk.className} text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-semibold leading-tight`}
        >
          {aboutBanner.header}
        </h1>
        <p
          className={`${inter.className} text-sm sm:text-base lg:text-lg xl:text-xl font-normal mt-6 md:mt-8 opacity-90 max-w-10/12 lg:max-w-8/12 xl:max-w-2xl mx-auto`}
        >
          {aboutBanner.description}
        </p>
      </div>
    </div>
  );
};

export default AboutBanner;
