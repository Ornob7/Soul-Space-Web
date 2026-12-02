"use client";

import React from "react";
import { grotesk, inter } from "@/components/fonts/fonts";
import TrainingCard from "@/components/trainingCard";
import trainingcard2 from "../../public/(forBusiness)/trainingcard2.png";
import trainingcard1 from "../../public/(forBusiness)/trainingcard1.png";
import trainingcard3 from "../../public/(forBusiness)/trainingcard3.png";
import trainingcard4 from "../../public/(forBusiness)/trainingcard4.png";
import { IBusinessFourthSection } from "@/types";
import { getImagePath } from "@/lib/getImagePath";

// Map of local images for fallback
const localImages = [
  trainingcard1,
  trainingcard2,
  trainingcard3,
  trainingcard4,
];

type Props = {
  sectionData: IBusinessFourthSection["value"];
};
const FbWorkplace = ({ sectionData }: Props) => {
  return (
    <div className="bg-[linear-gradient(to_top,_#22915C,_#6ACB9D)]">
      <div className="container section-space space-y-16 sm:space-y-20">
        {/* heading */}
        <div className="space-y-4 text-center text-white">
          <span className="bg-[#CCEDEE33] px-3 py-2 inline-block rounded-full text-base font-medium">
            Our Solutions
          </span>
          <div className="space-y-6">
            <h1
              className={`${grotesk.className} text-4xl sm:text-5xl lg:text-6xl font-semibold max-w-4xl mx-auto`}
            >
              {sectionData.header}
            </h1>
            <p
              className={`${inter.className} text-sm md:text-lg text-center font-normal max-w-2xl mx-auto`}
            >
              {sectionData.description}
            </p>
          </div>
        </div>
        {/* cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectionData.cards.length > 0 ? (
            sectionData.cards.map((card, index) => (
              <TrainingCard
                key={index}
                image={getImagePath(card.image || `${localImages[index]}`)}
                title={card.title}
                description={card.description}
                points={card.bulletPoints?.map((bp) => bp.point) || []}
                link={card.link}
              />
            ))
          ) : (
            // Fallback to original cards if API fails
            <>
              <TrainingCard
                image={trainingcard1}
                title="Employee Assistance Program (EAP)"
                description="Our Employee Assistance Program (EAP) blends professional counseling with smart technology to support your team’s mental wellbeing. Employees gain access to confidential sessions, personalized recommendations, and digital tools designed to reduce stress and improve resilience. By integrating our EAP, companies can strengthen workplace culture, lower absenteeism, and boost overall productivity."
                points={[
                  "Confidential online and in-person counseling",
                  "Smart AI matching with the right counselor",
                  "Interactive tools, games, and digital resources for everyday support",
                ]}
                link="#"
              />
              <TrainingCard
                image={trainingcard2}
                title="Training & Workshops"
                description="Enhance your team’s skills in managing mental health and stress with our tailored training programs. We offer sessions on different topics such as stress management, emotional intelligence, leadership, team building, depression, family counseling, anxiety and anger management, conflict resolution, communication, productivity tools, work-life balance, relationship management, mental health first aid, self-care, customer service, and mental health awareness to create a more supportive, healthy, joyful and successful workplace."
                points={[
                  "Expert-led Interactive Workshops and Sessions",
                  "On-demand Customized Modules",
                  "Interactive Digital Tools and Gamification",
                ]}
                link="#"
              />
              <TrainingCard
                image={trainingcard3}
                title="Solutions for the RMG Industry"
                description="In the dynamic and fast paced environment of the Ready-Made Garments (RMG) sector, employee and workers well-being is crucial. Our specialized programs address the unique challenges faced by RMG workers, offering targeted support to enhance their mental and emotional health. By prioritizing the mental well-being of your workforce, you can improve retention, reduce burnout, and create a more productive work environment."
                points={[
                  "On-site Counseling Service",
                  "Awareness Campaigns and Skill Development Training",
                  "Regular Check-Ins and Long Term Follow Up",
                ]}
                link="#"
              />
              <TrainingCard
                image={trainingcard4}
                title="Comprehensive Assessments"
                description="Gain valuable insights into your employees' mental well-being with our comprehensive assessment services. We offer evidence-based psychological assessments to identify stress levels, emotional health, and potential mental health issues. Our services include pre-recruitment screening assessments to ensure a strong fit between candidates and your organization’s culture and requirements."
                points={[
                  "Personalized and Real-time Assessment",
                  "Early Detection of Mental Health Risks",
                  "Periodic Reassessments and Progress Tracking",
                ]}
                link="#"
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default FbWorkplace;
