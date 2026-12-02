"use client";

import Image from "next/image";
import React from "react";
import { grotesk, inter } from "./fonts/fonts";
import bglogo from "../../public/aboutbg.png";
import { IBusinessSixthSection } from "@/types";

type Props = {
  sectionData: IBusinessSixthSection["value"];
};
const FbCommitted = ({ sectionData }: Props) => {
  const descriptionParagraphs = sectionData.description.split("\n");
  return (
    <div className="bg-[#01292D] text-white relative">
      <div className="container section-space flex flex-col md:flex-row gap-10">
        <div className="w-full md:w-1/2 xl:w-[380px]">
          <h1
            className={`${grotesk.className} text-3xl md:text-5xl font-semibold`}
          >
            {sectionData.title}
          </h1>
        </div>
        <div className="w-full md:w-1/2 xl:flex-1 space-y-4 max-w-2xl ml-auto">
          {descriptionParagraphs.length > 1 ? (
            descriptionParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`${inter.className} text-base font-normal`}
              >
                {paragraph}
              </p>
            ))
          ) : (
            <p className={`${inter.className} text-base font-normal`}>
              {sectionData.description}
            </p>
          )}
        </div>
      </div>

      {/* Background images */}
      <div className="absolute top-0 left-0 flex justify-between overflow-hidden opacity-20 pointer-events-none">
        <Image src={bglogo} alt="logo" priority />
        <Image
          className="ml-54 lg:ml-54 xl:ml-80 2xl:ml-292"
          src={bglogo}
          alt="logo"
          priority
        />
      </div>
    </div>
  );
};

export default FbCommitted;
