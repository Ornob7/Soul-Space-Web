import React from "react";
import { grotesk, inter } from "./fonts/fonts";

const AboutMentalHealth = () => {
  return (
    <div className="container section-space">
      <div className="flex flex-col justify-center items-center max-w-4xl mx-auto">
        <h1
          className={`${grotesk.className} text-[#01292D] text-center text-4xl lg:text-7xl font-semibold`}
        >
          Mental Health is <span className="text-[#01292D66]">Broken</span>
        </h1>

        <ul
          className={`${inter.className} text-[#01292D] text-sm lg:text-2xl font-medium list-disc pl-6 space-y-2 mt-12`}
        >
          <li>
            Report says,{" "}
            <span className="text-[#2BB673]">19% of Bangladeshi</span> adults
            suffer from mental health disorders
          </li>

          <li>
            Only 10% of those affected seek{" "}
            <span className="text-[#2BB673]">professional help</span>
          </li>

          <li>
            The treatment gap stands at nearly
            <span className="text-[#2BB673]">90%</span>
          </li>

          <li>
            18.7% of adults live with psychiatric disorders, women more than men
          </li>

          <li>
            Depression <span className="text-[#2BB673]">(57.9%)</span>, stress{" "}
            <span className="text-[#2BB673]">(59.7%)</span>, and anxiety{" "}
            <span className="text-[#2BB673]">(33.7%)</span> affect huge numbers.
          </li>

          <li>
            Around <span className="text-[#2BB673]">15%</span> of young adults
            report mental health issues. After disasters, up to 49% face anxiety
            and 60-71% of <span className="text-[#2BB673]">children</span> show
            PTSD.
          </li>

          <li>
            Just 0.05% of the health{" "}
            <span className="text-[#2BB673]">budget</span> is spent on mental
            health.
          </li>

          <li>
            Per capita spending is only{" "}
            <span className="text-[#2BB673]">$0.08 a year.</span>
          </li>

          <li>
            Report says,{" "}
            <span className="text-[#2BB673]">19% of Bangladeshi</span> adults
            suffer from mental health disorders
          </li>

          <li>
            <span className="text-[#2BB673]">60%</span> of the budget goes to
            hospitals, leaving little for community care
          </li>

          <li>
            Only 1.17 mental health workers exist{" "}
            <span className="text-[#2BB673]">per 100,000</span> people.
          </li>

          <li>
            Stigma remains a major barrier in both rural and{" "}
            <span className="text-[#2BB673]">urban</span> areas.
          </li>

          <li>
            <span className="text-[#2BB673]">16.5%</span> of rural populations
            experience mental morbidity.
          </li>

          <li>
            Many patients wait over{" "}
            <span className="text-[#2BB673]">10 months</span> before seeking
            care.
          </li>

          <li>
            <span className="text-[#2BB673]">22%</span> first turn to
            traditional or religious healers.
          </li>

          <li>
            Among rural women, prevalence ranges from{" "}
            <span className="text-[#2BB673]">6.5% to 31%.</span>
          </li>

          <li>
            During <span className="text-[#2BB673]">COVID-19</span>, 60.9% of
            university students reported mental exhaustion.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default AboutMentalHealth;
