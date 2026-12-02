// components/HomeFaq.tsx
import { Faq } from "./Faq";
import Link from "next/link";
import { Button } from "./ui/button";
import { MoveUpRight } from "lucide-react";
import { FaqSectionData } from "@/types";

// ─── Props ────────────────────────────────────────────────────────────────────

interface HomeFaqProps {
  data: FaqSectionData;
}

// ─── Component ────────────────────────────────────────────────────────────────
// No "use client" — this is a Server Component.
// It renders static markup; Faq (accordion) handles its own interactivity.

export default function HomeFaq({ data }: HomeFaqProps) {
  return (
    <section aria-labelledby="faq-heading" className="container section-space">
      <div className="grid sm:grid-cols-2 gap-12">
        {/* ── Left: heading + CTA ──────────────────────────────────────── */}
        <div>
          <h2
            id="faq-heading"
            className="text-[#01292D] text-[56px] font-semibold leading-tight"
          >
            {data?.header}
          </h2>

          <p className="text-[#01292D] text-lg font-normal mt-3">
            Find answers to common questions about our mental health services
            and support.
          </p>

          <Link href="/about">
            <Button
              className="rounded-3xl mt-8 h-12 bg-white shadow-[inset_0_-2px_1px_0_rgba(0,0,0,0.2)]
                         text-[#023439] text-base font-semibold px-1.5 pl-4 flex items-center"
            >
              Contact
              <span
                aria-hidden="true"
                className="ml-2 flex items-center justify-center w-9 h-9 bg-[#2BB673] rounded-full"
              >
                <MoveUpRight color="white" />
              </span>
            </Button>
          </Link>
        </div>

        {/* ── Right: accordion ─────────────────────────────────────────── */}
        <Faq faqs={data.faqs} />
      </div>
    </section>
  );
}
