"use client";
import Image from "next/image";
import logo from "../../public/greenlogo.png";
import phone from "../../public/aboutPhone.png";
import dashboard from "../../public/dashboard.png";
import { IAboutFourthSection } from "@/types";
import { getImagePath } from "@/lib/getImagePath";
import { useState } from "react";

interface AboutBuiltProps {
  aboutFourthSection: IAboutFourthSection["value"];
}

const AboutBuilt = ({ aboutFourthSection }: AboutBuiltProps) => {
  const [dashboardError, setDashboardError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);

  const dashboardSrc =
    !dashboardError && aboutFourthSection?.backgroundImage
      ? getImagePath(aboutFourthSection.backgroundImage)
      : dashboard;

  const phoneSrc =
    !phoneError && aboutFourthSection?.overlayImage
      ? getImagePath(aboutFourthSection.overlayImage)
      : phone;

  return (
    <div className="container section-space space-y-10 md:space-y-20">
      {/* heading */}
      <div className="flex flex-wrap justify-center items-center text-[#01292D] gap-2 sm:gap-4">
        <h1 className="about-heading">So we built</h1>
        <Image
          className="w-10 h-10 sm:w-14 sm:h-14"
          src={logo}
          alt="logo"
          priority
        />
        <h1 className="text-[#2BB673] about-heading">SoulSpace</h1>
      </div>

      {/*
        Wrapper gives right + bottom padding so the absolute phone
        overlay never overflows the container and isn't clipped.
        Padding scales up at each breakpoint as the phone gets larger.
      */}
      <div className="relative max-w-5xl mx-auto">
        {/* dashboard image */}
        <Image
          className="w-full h-auto rounded-xl"
          src={dashboardSrc}
          alt="dashboard"
          width={1200}
          height={600}
          priority
          onError={() => setDashboardError(true)}
        />

        {/*
          Phone overlay — hidden on xs (overlaps badly at <640px).
          Positioned bottom-right, size and offset scale with breakpoints.
        */}
        <div
          className="absolute
                     -bottom-[6%]   -right-[2%]   w-[16%]
                     md:-bottom-[8%]  md:-right-[4%]  md:w-[18%]
                     lg:-bottom-[10%] lg:-right-[5%]  lg:w-[20%]
                     xl:-bottom-[12%] xl:-right-[6%]  xl:w-[22%]
                     max-w-[227px]"
        >
          <Image
            className="w-full h-auto"
            src={phoneSrc}
            alt="phone"
            width={300}
            height={470}
            priority
            onError={() => setPhoneError(true)}
          />
        </div>
      </div>
    </div>
  );
};

export default AboutBuilt;
