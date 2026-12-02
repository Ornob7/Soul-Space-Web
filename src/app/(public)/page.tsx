import BottomBanner from "@/components/BottomBanner";
import HomeBanner from "@/components/HomeBanner";
import TwoAppsOnePurpose from "@/components/TwoAppsOnePurpose";
import ProfessionalCounselling from "@/components/ProfessionalCounselling";
import YourMentalHealthMatters from "@/components/YourMentalHealthMatters";
import TransformYourMentalWellbeingToday from "@/components/TransformYourMentalWellbeingToday";
import YourJourneyToWellbeing from "@/components/YourJourneyToWellbeing";
import DevelopedByProfessionals from "@/components/DevelopedByProfessionals";
import EnrichYourMentalPallete from "@/components/EnrichYourMentalPallete";
import HomeFaq from "@/components/HomeFaq";
import ExploreOurLatestInsight from "@/components/ExploreOurLatestInsight";
import {
  FaqSectionData,
  IAPIResponse,
  IEnrichYourMentalPallete,
  IHomeBanner,
  ISectionData,
  ITwoAppsOnePurpose,
  IYourJourneyToWellbeing,
} from "@/types";
import { apiRoutes } from "@/lib/route";
import phoneinhand from "../../../public/phoneinhand.png";
import chats from "../../../public/chats.png";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { fetchApi } from "@/lib/fetcher";
import { getSection } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: "Soul Space | Mental wellness for individuals and teams",
  description:
    "Discover confidential counselling, wellbeing tools, courses, blogs, and support designed for modern teams and individuals.",
  path: "/",
});

export default async function PublicHome() {
  let homeBannerData: IHomeBanner["value"] = {
    title: "Empowering Mental Health Supports",
    subtitle:
      "Our platform provides 24/7 access to professional mental health support tailored for corporate clientss.",
    backgroundImage: "/banner.png",
  };

  let secondSectionData: ITwoAppsOnePurpose["value"] = {
    header: "Two Apps, One Purpose",
    leftImage: ``,
    rightImage: ``,
    description:
      "Complete mental health solutions for individuals and organizations",
    leftDescription:
      "Discover personalized mental health support designed to meet your unique needs and help you thrive.",
    rightDescription:
      "Enhance employee well-being with our comprehensive corporate mental health services and analytics.",
  };

  let sixthSectionData: IYourJourneyToWellbeing["value"] = {
    header: "Your Journey to Wellbeing",
    items: [],
    image: "/image6thp.png",
  };

  let eighthSectionData: IEnrichYourMentalPallete["value"] = {
    header: "Enrich Your Mental Palette",
    leftTitle: "Exam Anxiety Short Course",
    rightTopImage: `${phoneinhand}`,
    rightTopTitle: "Stress test",
    leftDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.",
    rightBottomImage: `${chats}`,
    rightBottomTitle: "Anxiety Alchemist",
    rightTopDescription: "Suspendisse varius enim in eros elementum tristique.",
    rightBottomDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  };

  let faqSectionData: FaqSectionData = {
    header: "FAQs",
    faqs: [
      {
        question: "What services do you offer?",
        answer:
          "We provide individual, couple, and family counseling services. Our psychologists are available 24/7 to assist clients with their mental health needs. You can choose between video calls, audio calls, or real-time text.",
      },
      {
        question: "Is my information secure?",
        answer:
          "All your data is encrypted end-to-end and stored securely. We never share your personal information with third parties.",
      },
      {
        question: "How do I subscribe?",
        answer:
          "Choose a plan on our pricing page, complete checkout, and you'll have immediate access to your chosen services.",
      },
      {
        question: "Can I change my plan?",
        answer:
          "Yes — you can upgrade, downgrade, or cancel your plan at any time from your account dashboard.",
      },
      {
        question: "What if I need help?",
        answer:
          "Our support team is available around the clock via live chat, email, or phone.",
      },
    ],
  };

  const sections = [
    "home_banner",
    "second_section",
    "sixth_section",
    "eighth_section",
    "faq_section",
  ];

  const { data, error } = await fetchApi.get<IAPIResponse<ISectionData[]>>(
    `${apiRoutes.landingPage.get_landing_page_by_keys}?keys=${sections.join(",")}`,
    {
      revalidate: 120,
      tags: ["landing-page"],
    },
  );

  homeBannerData =
    getSection<IHomeBanner["value"]>("home_banner", data?.data, error) ??
    homeBannerData;

  secondSectionData =
    getSection<ITwoAppsOnePurpose["value"]>(
      "second_section",
      data?.data,
      error,
    ) ?? secondSectionData;

  sixthSectionData =
    getSection<IYourJourneyToWellbeing["value"]>(
      "sixth_section",
      data?.data,
      error,
    ) ?? sixthSectionData;

  eighthSectionData =
    getSection<IEnrichYourMentalPallete["value"]>(
      "eighth_section",
      data?.data,
      error,
    ) ?? eighthSectionData;

  faqSectionData =
    getSection<FaqSectionData>("faq_section", data?.data, error) ??
    faqSectionData;

  return (
    <section className="bg-white">
      <div className="p-2">
        <HomeBanner bannerData={homeBannerData} />
      </div>
      <TwoAppsOnePurpose sectionData={secondSectionData} />
      <ProfessionalCounselling />
      <YourMentalHealthMatters />
      <TransformYourMentalWellbeingToday />
      <YourJourneyToWellbeing data={sixthSectionData} />
      <DevelopedByProfessionals />
      <EnrichYourMentalPallete sectionData={eighthSectionData} />
      <HomeFaq data={faqSectionData} />
      <ExploreOurLatestInsight />
      <BottomBanner />
    </section>
  );
}
