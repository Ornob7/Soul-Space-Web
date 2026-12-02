import AboutBanner from "@/components/AboutBanner";
import AboutMentalHealth from "@/components/AboutMentalHealth";
import AboutQuotes from "@/components/AboutQuotes";
import AboutBuilt from "@/components/AboutBuilt";
import AboutImpact from "@/components/AboutImpact";
import BottomBanner from "@/components/BottomBanner";
import {
  IAboutBanner,
  IAboutFifthSection,
  IAboutFourthSection,
  IAboutThirdSection,
  IAPIResponse,
  ISectionData,
} from "@/types";
import { apiRoutes } from "@/lib/route";
import aboutBanner1 from "../../../../public/aboutBanner1.png";
import aboutBanner2 from "../../../../public/aboutBanner2.png";
import aboutBanner3 from "../../../../public/aboutBanner3.png";
import aboutBanner4 from "../../../../public/aboutBanner4.png";
import aboutBanner5 from "../../../../public/aboutBanner5.png";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { fetchApi } from "@/lib/fetcher";
import { getSection } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: "About Soul Space | Building healthier workplaces",
  description:
    "Learn how Soul Space helps people access confidential support and helps organizations build healthier, more resilient workplaces.",
  path: "/about",
});

const page = async () => {
  let aboutBannerData: IAboutBanner["value"] = {
    header: "Building Healthier Workplaces Together",
    description:
      "At Soul Space, we make mental wellbeing simple and accessible. Through confidential counseling and supportive tools, we help employees thrive and companies build healthier workplaces.",
    image1: `${aboutBanner1}`,
    image2: `${aboutBanner2}`,
    image3: `${aboutBanner3}`,
    image4: `${aboutBanner4}`,
    image5: `${aboutBanner5}`,
  };

  let aboutQuotesData: IAboutThirdSection["value"] = {
    title1: "The questions seem easy",
    title2: "The answers rarely are",
    quotes: [
      { quote: "Am I really okay, or just coping?" },
      { quote: "How do I balance work and mental health?" },
      { quote: "Whats the right time to seek help?" },
      { quote: "Who will understand me without judgment?" },
      { quote: "How do I take care of my mind every day?" },
    ],
  };

  let aboutFourthSectionData: IAboutFourthSection["value"] = {
    overlayImage: "",
    backgroundImage: "",
  };

  let aboutFifthSectionData: IAboutFifthSection["value"] = {
    title: "Our Impact So Far",
    description:
      "We are proud of the difference Soul Space has made by supporting employees and organizations worldwide. With trusted counseling, engaging tools, and ongoing care, we continue to help people build stronger minds and healthier workplaces every day.",
    sessionsDelivered: "00",
    companiesSupported: "00",
  };

  const sections = [
    "about_banner",
    "about_quotes",
    "about_fourth_section",
    "about_fifth_section",
  ];

  const { data, error } = await fetchApi.get<IAPIResponse<ISectionData[]>>(
    `${apiRoutes.landingPage.get_landing_page_by_keys}?keys=${sections.join(",")}`,
    {
      revalidate: 120,
      tags: ["landing-page"],
    },
  );

  aboutBannerData =
    getSection<IAboutBanner["value"]>("about_banner", data?.data, error) ??
    aboutBannerData;

  aboutQuotesData =
    getSection<IAboutThirdSection["value"]>(
      "about_quotes",
      data?.data,
      error,
    ) ?? aboutQuotesData;

  aboutFourthSectionData =
    getSection<IAboutFourthSection["value"]>(
      "about_fourth_section",
      data?.data,
      error,
    ) ?? aboutFourthSectionData;

  aboutFifthSectionData =
    getSection<IAboutFifthSection["value"]>(
      "about_fifth_section",
      data?.data,
      error,
    ) ?? aboutFifthSectionData;

  return (
    <section className="bg-white">
      {/* banner */}
      <AboutBanner aboutBanner={aboutBannerData} />

      {/* mental health is broken */}
      <AboutMentalHealth />

      {/* 3rd page */}
      <div className="p-1 sm:p-2">
        <AboutQuotes aboutQuotes={aboutQuotesData} />
      </div>

      {/* So we built soul space */}
      <AboutBuilt aboutFourthSection={aboutFourthSectionData} />

      {/* our impact so far */}
      <AboutImpact aboutFifthSection={aboutFifthSectionData} />

      {/* Take the first step  _#F3F6F8*/}
      <BottomBanner firstColor="bg-white" />
    </section>
  );
};

export default page;
