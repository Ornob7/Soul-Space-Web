import ContactForm from "@/components/ContactForm";
import HomeFaq from "@/components/HomeFaq";
import FbBanner from "@/components/FbBanner";
import FbTogether from "@/components/FbTogether";
import FbAsPart from "@/components/FbAsPart";
import FbWorkplace from "@/components/FbWorkplace";
import FbCommitted from "@/components/FbCommitted";
import {
  FaqSectionData,
  IAPIResponse,
  IBusinessBanner,
  IBusinessFourthSection,
  IBusinessSecondSection,
  IBusinessSixthSection,
  IBusinessThirdSection,
  ISectionData,
} from "@/types";
import { apiRoutes } from "@/lib/route";
import banner from "../../../../public/forbusiness.png";
import arong from "../../../../public/(forBusiness)/arong.png";
import nagad from "../../../../public/(forBusiness)/nagad.png";
import sc from "../../../../public/(forBusiness)/sc.png";
import bkash from "../../../../public/(forBusiness)/bkash.png";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { getSection } from "@/lib/utils";
import { fetchApi } from "@/lib/fetcher";

export const metadata: Metadata = createPageMetadata({
  title: "For Business | Workplace wellbeing solutions",
  description:
    "See how Soul Space helps companies improve employee wellbeing through counseling, support tools, and workplace mental health programs.",
  path: "/forBusiness",
});

const forBusiness = async () => {
  let businessBannerData: IBusinessBanner["value"] = {
    header: "Stronger Employees, Stronger Companies",
    description:
      "We help companies support employee wellbeing through confidential counseling and tools that build healthier, more productive teams.",
    image: `${banner}`,
  };

  let businessSecondSectionData: IBusinessSecondSection["value"] = {
    header: "Together for Better wellbeing",
    description:
      "We work hand in hand with organizations to create lasting partnerships that prioritize mental health. By combining our expertise with your commitment, we build stronger, healthier, and more supportive workplaces.",
    images: [`${arong}`, `${nagad}`, `${sc}`, `${bkash}`],
    videoUrl: "https://www.youtube.com/embed/X-f-9l9S0EU?si=vOS3yDvyQ0idth5t",
  };

  let businessThirdSectionData: IBusinessThirdSection["value"] = {
    title: "As part of Soul Space Youll be...",
    statements: [
      { statement: "A genuine passion for mental health and wellbeing." },
      { statement: "Strong communication and teamwork skills." },
      { statement: "Ability to adapt in a fast-paced, growing organization." },
      { statement: "Commitment to confidentiality and ethical practices." },
      { statement: "Willingness to learn and grow with the team." },
      { statement: "Problem-solving mindset with a proactive attitude." },
      {
        statement: "Respect for diversity and an inclusive workplace culture.",
      },
      {
        statement:
          "Professionalism and responsibility in delivering tasks on time.",
      },
    ],
  };

  let businessFourthSectionData: IBusinessFourthSection["value"] = {
    header: "Workplace Wellbeing Solutions",
    description:
      "Our solutions combine counseling, AI support, and digital tools to boost employee wellbeing and help organizations build healthier workplaces.",
    cards: [],
  };

  let businessSixthSectionData: IBusinessSixthSection["value"] = {
    title: "We’re Committed to Diversity & Inclusion",
    description:
      "At Soul Space, we believe diversity is more than a value — it’s essential to our mission of supporting mental wellbeing for all. A team that reflects different identities, experiences, and perspectives allows us to build solutions that truly serve everyone.\n\nThat’s why we actively encourage applications from women, people of color, individuals with disabilities, and veterans. Your voice matters here, and together we can create a healthier, more inclusive future.",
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
    "business_banner",
    "business_second_section",
    "business_third_section",
    "business_fourth_section",
    "business_sixth_section",
    "faq_section",
  ];

  const { data, error } = await fetchApi.get<IAPIResponse<ISectionData[]>>(
    `${apiRoutes.landingPage.get_landing_page_by_keys}?keys=${sections.join(",")}`,
    {
      revalidate: 120,
      tags: ["landing-page"],
    },
  );

  businessBannerData =
    getSection<IBusinessBanner["value"]>(
      "business_banner",
      data?.data,
      error,
    ) ?? businessBannerData;

  businessSecondSectionData =
    getSection<IBusinessSecondSection["value"]>(
      "business_second_section",
      data?.data,
      error,
    ) ?? businessSecondSectionData;

  businessThirdSectionData =
    getSection<IBusinessThirdSection["value"]>(
      "business_third_section",
      data?.data,
      error,
    ) ?? businessThirdSectionData;

  businessFourthSectionData =
    getSection<IBusinessFourthSection["value"]>(
      "business_fourth_section",
      data?.data,
      error,
    ) ?? businessFourthSectionData;

  businessSixthSectionData =
    getSection<IBusinessSixthSection["value"]>(
      "business_sixth_section",
      data?.data,
      error,
    ) ?? businessSixthSectionData;
  faqSectionData =
    getSection<FaqSectionData>("faq_section", data?.data, error) ??
    faqSectionData;

  return (
    <section className="bg-white w-full h-full">
      {/* Banner */}
      <FbBanner banner={businessBannerData} />

      {/* together for Better well being */}
      <FbTogether sectionData={businessSecondSectionData} />

      {/* As part of Soul Space You'll be... */}
      <FbAsPart sectionData={businessThirdSectionData} />

      {/* workplace wellbeing solutions  */}
      <FbWorkplace sectionData={businessFourthSectionData} />

      {/* FAQ */}
      <HomeFaq data={faqSectionData} />

      {/* We are Commited to Diversity & Inclusion */}
      <FbCommitted sectionData={businessSixthSectionData} />

      {/* Lets Start the Conversation */}
      <div className="section-space px-1">
        <ContactForm />
      </div>
    </section>
  );
};

export default forBusiness;
