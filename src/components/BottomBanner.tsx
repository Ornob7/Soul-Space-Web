import React from "react";

import lastbanner from "../../public/lastbanner.png";
import lastbanneroverlay from "../../public/lastbanneroverlay.png";
import { grotesk, inter } from "./fonts/fonts";
import Link from "next/link";
import { Button } from "./ui/button";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  firstColor?: string;
};
const BottomBanner = ({ firstColor }: Props) => {
  return (
    <section
      className="section-space bg-cover bg-center bg-no-repeat relative overflow-hidden h-[800px] flex items-center"
      style={{
        backgroundImage: `url(${lastbanner.src})`,
        backgroundColor: "rgba(0,0,0,0.5)",
        backgroundBlendMode: "multiply",
      }}
    >
      <div
        className={cn(
          "absolute py-8 left-0 top-0 w-full bg-[#F3F6F8] rounded-b-4xl z-10",
          firstColor,
        )}
      ></div>
      <div className="absolute py-8 left-0 bottom-0 w-full bg-white rounded-t-4xl z-10"></div>
      <div className="w-full max-w-[500px] h-[400px] sm:h-[500px] md:h-[600px] absolute -bottom-10 -right-5 md:right-0">
        <Image
          src={lastbanneroverlay}
          fill
          alt="bannerol"
          className="object-contain"
        />
      </div>

      {/* Take the first step */}
      <div className="container relative z-10">
        <div className="text-white max-w-md">
          <h1
            className={`${grotesk.className} text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold`}
          >
            Take the First Step
          </h1>
          <p
            className={`${inter.className} max-w-lg mt-6 text-base sm:text-lg font-normal mx-auto lg:mx-0`}
          >
            Book a consultation with our expert psychologists and take the first
            step towards better mental health.
          </p>
          <Link href="/services/counselors">
            <Button className="rounded-3xl mt-8 h-12 bg-[#2BB673] shadow-[inset_0_-2px_1px_0_rgba(0,0,0,0.2)] text-white text-base font-semibold px-1.5 pl-4 flex items-center mx-auto lg:mx-0 w-fit">
              Book an Appointment
              <span className="ml-2 flex items-center justify-center w-9 h-9 bg-white rounded-full">
                <MoveUpRight color="black" />
              </span>
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BottomBanner;
