import Image from "next/image";
import spbanner from "../../../../public/spbanner.png";
import { grotesk, inter } from "@/components/fonts/fonts";
import { Clock, MoveUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { IAPIResponse, ICounsellingService } from "@/types";
import { apiRoutes } from "@/lib/route";
import { getImagePath } from "@/lib/getImagePath";
import TakaIcon from "@/components/TakaIcon";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { fetchApi } from "@/lib/fetcher";

export const metadata: Metadata = createPageMetadata({
  title: "Counselling Services | Soul Space",
  description:
    "Explore confidential counselling services built to support individual wellbeing, teams, and organizations.",
  path: "/services",
});

const servicesPage = async () => {
  let services: ICounsellingService[] = [];

  try {
    const { data } = await fetchApi.get<IAPIResponse<ICounsellingService[]>>(
      apiRoutes.counsellingTypes.getAllActiveCounsellingTypes,
    );
    services = data?.data ?? [];
  } catch {
    services = [];
  }

  return (
    <section className="container mt-36 space-y-12">
      {/* banner */}
      <div className="relative rounded-4xl h-[350px] sm:h-[450px] overflow-hidden">
        <Image
          className="w-full h-full filter grayscale"
          src={spbanner}
          alt="banner"
        />
        <div className="absolute inset-0 bg-[#22915C] opacity-70"></div>
        <div className="absolute text-center inset-0 flex flex-col items-center justify-center text-white z-10">
          <h1
            className={`${grotesk.className} text-3xl md:text-5xl xl:text-7xl font-semibold`}
          >
            Our Counseling Services
          </h1>
          <p
            className={`${inter.className} w-7/12 mt-4 md:mt-8 text-xs md:text-sm xl:text-lg font-medium max-w-md text-center`}
          >
            Explore our comprehensive services designed to support your mental
            well-being.
          </p>
        </div>
      </div>

      {/* counseling section */}
      <div className="section-space space-y-15">
        {services.length === 0 ? (
          <p className="text-center text-gray-600 col-span-full">
            No counselling services available at the moment.
          </p>
        ) : (
          services.map((service: ICounsellingService, index: number) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={service?.slug}
                className="flex flex-col gap-6 p-6 md:p-10 md:flex-row rounded-xl items-center bg-white shadow-[-6px_-16px_62px_rgba(34,145,92,0.3),-36px_-6px_62px_rgba(34,145,92,0.25),0px_6px_12px_rgba(0,0,0,0.05)]"
              >
                {/* texts */}
                {/*
                  Mobile:  always order-2 → text sits below image
                  Desktop: odd rows  (isEven) → order-1 = text LEFT,  image RIGHT
                           even rows (!isEven) → order-3 = text RIGHT, image LEFT
                */}
                <div
                  className={`w-full md:w-1/2 space-y-10 order-2 ${
                    isEven ? "md:order-1" : "md:order-3"
                  }`}
                >
                  <div>
                    <h1
                      className={`${grotesk.className} text-4xl sm:text-5xl lg:text-6xl text-center`}
                    >
                      {service?.title}
                    </h1>
                    <p
                      className={`${inter.className} text-center w-full md:w-7/12 mx-auto mt-4`}
                    >
                      {service?.description}
                    </p>
                  </div>
                  <div className="w-full flex flex-col justify-center items-center">
                    <p className="bg-[#E5EAEB] max-w-[140px] text-base text-black flex py-1 px-2 font-medium rounded-full">
                      <span className="mr-1">
                        <Clock />
                      </span>
                      {service?.duration} minutes
                    </p>

                    <p
                      className={`${inter.className} text-lg font-bold text-[#2BB673] flex items-center mt-3.5`}
                    >
                      <TakaIcon /> {service?.price_min}-{service?.price_max} BDT
                    </p>

                    <Link href={`/services/counselors?type=${service?.id}`}>
                      <Button className="w-72 flex-1 rounded-3xl mt-8 h-10 bg-[#023439] text-white text-base font-semibold px-1.5 pl-20 flex justify-between items-center hover:bg-black">
                        Get started now
                        <span className="flex items-center justify-center w-7 h-7 bg-white rounded-full">
                          <MoveUpRight color="black" />
                        </span>
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* image */}
                {/*
                  Mobile:  always order-1 → image sits on top
                  Desktop: always order-2 → sits between text order-1 and order-3
                */}
                <div
                  className="w-full md:flex-1 order-1 md:order-2 xl:px-10 rounded-lg overflow-hidden
                    h-[280px] sm:h-[360px] md:h-auto md:min-h-[400px] relative"
                >
                  <Image
                    fill
                    className="object-cover"
                    src={getImagePath(service?.thumbnail)}
                    alt={`Thumbnail of ${service?.title}`}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};

export default servicesPage;
