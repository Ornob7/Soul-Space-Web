"use client";

import React from "react";
import { inter } from "@/components/fonts/fonts";
import { useSearchParams } from "next/navigation";

function PaymentFailedPage() {
  const status = useSearchParams()?.get("status") || "failed";
  // SSLCommerz flagged the payment as risky: it is held for a manual check.
  const review = status === "under review";
  return (
    <div className="container py-32">
      <div className="bg-[#04575F] w-full rounded-2xl p-10 flex flex-col items-center gap-3">
        <h1 className="text-white text-2xl font-semibold">Payment {status}</h1>
        <p className={`${inter.className} text-white text-center`}>
          {review
            ? "Your payment was received but needs a quick check before your booking is confirmed. We will update you soon."
            : "Your payment could not be processed. Please check your details or try again later."}
        </p>
        <p className={`${inter.className} text-white text-center`}>
          If you have any questions, please contact our support team.
        </p>
      </div>
    </div>
  );
}

export default PaymentFailedPage;
