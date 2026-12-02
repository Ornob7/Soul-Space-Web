"use client";

import React from "react";
import Timelinelp from "./TimelineLP";
import { grotesk, inter } from "./fonts/fonts";
import Image from "next/image";
import { CalendarPlus2, Clock4, House } from "lucide-react";
import leaf from "../../public/leaf.png";
import blob from "../../public/Blob.png";
import { IYourJourneyToWellbeing } from "@/types";
import { getImagePath } from "@/lib/getImagePath";
import Link from "next/link";
import { buttonVariants } from "./ui/button";

type Props = {
  data: IYourJourneyToWellbeing["value"];
};

const YourJourneyToWellbeing = ({ data }: Props) => {
  return (
    <div className="bg-[#01292D] w-full rounded-3xl relative -mt-4">
      <Image
        src={leaf}
        alt="leaf bg"
        className="hidden md:flex absolute -bottom-1 -left-8 opacity-10 w-[350px] h-[480px]"
      />

      <div className="container py-12 sm:py-16 lg:py-24 flex flex-col lg:flex-row gap-12 sm:gap-16 lg:gap-20">
        {/* ── LEFT IMAGE ── */}
        <div className="w-full lg:w-1/2 lg:max-w-[584px] relative">
          {/*
            On mobile/tablet: fixed height so the image & overlay card
            have room to breathe. On lg+ the original h-[650px] applies.
          */}
          <div className="relative h-[340px] sm:h-[480px] lg:h-[650px]">
            <Image
              src={data?.image ? getImagePath(data?.image) : "/image6thp.png"}
              alt="journey"
              fill
              className="object-cover rounded-md relative z-30"
            />

            <Image
              src={blob}
              alt="background blob"
              className="absolute top-20 left-10 z-20 scale-230"
            />

            {/* Overlay card — shifts up a bit on small screens so it doesn't overflow as badly */}
            <div
              className={`${inter.className} space-y-2.5 absolute -bottom-10 right-3 sm:right-6 z-30 bg-white p-3 rounded-lg w-[230px] sm:w-[270px]`}
            >
              <div>
                <h1 className="text-[#1F2937] text-[13px] sm:text-[14px] font-semibold">
                  Book an appointment
                </h1>
                <p className="text-muted-foreground text-[10px] font-normal mt-0.5">
                  Easy process of booking an appointment according to your
                  convenience.
                </p>
              </div>

              <div>
                <div className="text-muted-foreground flex text-[10px] font-medium gap-1 mt-2.5 items-center">
                  <CalendarPlus2 size={18} className="primary" />
                  Flexible scheduling
                </div>
                <div className="text-muted-foreground flex text-[10px] font-medium gap-1 mt-2 mb-2 items-center">
                  <Clock4 size={18} className="primary" />
                  60-90 minutes session
                </div>
                <div className="text-muted-foreground flex text-[10px] font-medium gap-1 items-center">
                  <House size={18} className="primary" />
                  Online & In-person session
                </div>
              </div>

              <Link
                href="/services/counselors"
                className={buttonVariants({
                  variant: "primary",
                  className: "w-full inline-block",
                })}
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>

        {/* ── RIGHT SIDE ──
            Extra top padding on mobile/tablet to clear the overlay card
            that hangs below the image (-bottom-10 = 40px).
        ── */}
        <div className="w-full lg:flex-1 flex flex-col text-white pt-14 lg:pt-0">
          <p className="w-21 rounded-2xl px-3 py-1 bg-white/10 text-base font-medium">
            Process
          </p>

          <h1
            className={`${grotesk.className} text-2xl sm:text-3xl lg:text-[56px] font-semibold mt-6 mb-10 lg:mb-15`}
          >
            {data?.header || "Your Journey to Wellbeing"}
          </h1>

          {/* PASS API ITEMS */}
          <Timelinelp items={data?.items || []} />
        </div>
      </div>
    </div>
  );
};

export default YourJourneyToWellbeing;
