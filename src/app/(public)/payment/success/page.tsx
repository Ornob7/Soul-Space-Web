"use client";

import React from "react";
import successImage from "../../../../../public/Artwork.png";
import Image from "next/image";
import { inter } from "@/components/fonts/fonts";
import { useSearchParams } from "next/navigation";
function PaymentSuccessPage() {
  const type = useSearchParams()?.get("type");

  return (
    <div className="container py-32">
      <div className="bg-[#04575F] w-full rounded-2xl p-10 flex flex-col items-center gap-3">
        <div className="w-[278px] h-[240px] relative">
          <Image
            src={successImage}
            alt="success"
            className="w-full object-cover"
            fill
          />
        </div>
        <h1 className="text-white">
          {type === "course"
            ? "Your course enrollment is successful"
            : "Your booking is successful"}
        </h1>
        <p className={`${inter.className} text-[#66F9B2]`}>
          If you proceed with the coverage wait for the authority to approve the
          booking.
        </p>
      </div>
    </div>
  );
}

export default PaymentSuccessPage;
