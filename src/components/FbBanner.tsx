"use client";

import Image from "next/image";
import React from "react";
import { grotesk, inter } from "./fonts/fonts";
import Link from "next/link";
import { Button } from "./ui/button";
import { MoveUpRight } from "lucide-react";
import leaf from "../../public/(forBusiness)/Subtract.png";
import { IBusinessBanner } from "@/types";
import { getImagePath } from "@/lib/getImagePath";

type Props = {
  banner: IBusinessBanner["value"];
};

const FbBanner = ({ banner }: Props) => {
  return (
    <div className="container py-8 sm:py-10 mt-30">
      <div
        className="relative overflow-hidden bg-cover bg-center bg-no-repeat rounded-xl min-h-[400px]"
        style={{
          backgroundImage: `url(${banner?.image ? getImagePath(banner.image) : "/forbusiness.png"})`,
        }}
      >
        {/* Leaf Image (overlay) */}
        <Image
          className="absolute rounded-xl -left-12 top-46 transform -translate-y-1/2 w-8/12 h-[430px] z-20"
          src={leaf}
          alt="leaf"
          priority
        />

        {/* Text Overlay */}
        <div className="absolute inset-0 flex flex-col justify-center z-30 text-left max-w-2xl space-y-6 p-6 lg:p-12 text-white">
          <h1
            className={`${grotesk.className} text-4xl sm:text-5xl lg:text-6xl font-semibold`}
          >
            {banner.header}
          </h1>
          <p className={`${inter.className} text-sm md:text-lg font-normal`}>
            {banner.description}
          </p>
          <Link href="#">
            <Button className="rounded-3xl mt-8 h-12 bg-[#023439] shadow-[inset_0_-2px_1px_0_rgba(0,0,0,0.2)] text-white text-base font-semibold px-1.5 pl-4 flex items-center">
              Join our team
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

export default FbBanner;
