"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { MoveUpRight } from "lucide-react";
import { grotesk, inter } from "./fonts/fonts";
import { IHomeBanner } from "@/types";
import { getImagePath } from "@/lib/getImagePath";

type Props = {
  bannerData: IHomeBanner["value"];
};

const HomeBanner = ({ bannerData }: Props) => {
  return (
    <div
      className="h-screen w-full bg-cover bg-center bg-no-repeat rounded-xl relative"
      style={{
        backgroundImage: `url('${bannerData?.backgroundImage ? getImagePath(bannerData.backgroundImage) : "/banner.png"}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30 rounded-xl"></div>

      <div className="relative  flex items-center justify-start h-full text-white z-10">
        <div className="container">
          <h1
            className={`${grotesk.className} text-4xl md:text-7xl font-semibold lg:max-w-[706px]`}
          >
            {bannerData.title}
          </h1>
          <p className={`${inter.className} max-w-lg mt-6 text-lg font-normal`}>
            {bannerData.subtitle}
          </p>
          <Link href="/services">
            <Button className="rounded-3xl mt-8 h-12 bg-[#2BB673] hover:bg-[#2BB673]/90 shadow-[inset_0_-2px_1px_0_rgba(0,0,0,0.2)] text-white text-base font-semibold px-1.5 pl-4 flex items-center">
              Book an Appointment now
              <span className="ml-2 flex items-center justify-center w-9 h-9 bg-white rounded-full">
                <MoveUpRight color="black" />
              </span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomeBanner;
