import React from "react";
import { grotesk } from "./fonts/fonts";

import aboutbgg from "../../public/aboutbgg.png";
import { IAboutThirdSection } from "@/types";
type Props = {
  aboutQuotes: IAboutThirdSection["value"];
};
const AboutQuotes = ({ aboutQuotes }: Props) => {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat rounded-lg"
      style={{ backgroundImage: `url(${aboutbgg.src})` }}
    >
      <div className="px-4 max-w-3xl mx-auto section-space space-y-16 sm:space-y-20 lg:space-y-24">
        <div className="space-y-10 sm:space-y-14 text-white font-semibold">
          {aboutQuotes.quotes.map((quote, index) => {
            return (
              <h4
                className="opacity-50 text-3xl leading-[110%] text-center"
                key={index}
              >
                {quote.quote}
              </h4>
            );
          })}
        </div>
        <div>
          <h2 className={`${grotesk.className} about-heading`}>
            {aboutQuotes.title1}
          </h2>
          <h2 className={`${grotesk.className} about-heading opacity-60 mt-8`}>
            {aboutQuotes.title2}
          </h2>
        </div>
      </div>
    </div>
  );
};

export default AboutQuotes;
