"use client";

import React from "react";
import { grotesk } from "./fonts/fonts";
import Image from "next/image";
import { IBusinessSecondSection } from "@/types";
import { getImagePath } from "@/lib/getImagePath";

type Props = {
  sectionData: IBusinessSecondSection["value"];
};

const FbTogether = ({ sectionData }: Props) => {
  return (
    <div className="container section-space space-y-16 sm:space-y-20">
      {/* heading */}
      <div className="text-[#01292D] space-y-7 max-w-3xl mx-auto text-center">
        <h1
          className={`${grotesk.className} text-4xl sm:text-5xl lg:text-6xl font-semibold`}
        >
          {sectionData.header}
        </h1>
        <p className="text-sm md:text-lg font-normal">
          {sectionData.description}
        </p>
        {/* partner list */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-5 md:gap-8">
          {sectionData.images.length > 0 &&
            sectionData.images.map((imgUrl, index) => (
              <Image
                key={index}
                src={getImagePath(imgUrl)}
                alt={`partner-${index}`}
                width={100}
                height={50}
                className="w-16 md:w-auto"
              />
            ))}
        </div>
      </div>
      {/* video */}
      <div className="aspect-video rounded-xl overflow-hidden">
        <iframe
          className="w-full h-full"
          src={sectionData.videoUrl}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

export default FbTogether;
