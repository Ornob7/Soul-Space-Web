"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "./ui/button";
import { MoveUpRight } from "lucide-react";
import { grotesk, inter } from "./fonts/fonts";
import banner from "../../public/banner.png";
import { getImagePath } from "@/lib/getImagePath";

const BASE_URL_LOCAL = process.env.NEXT_PUBLIC_API_BASE_URL;

// Interface for the API response
interface HomeBannerData {
  id: string;
  key: string;
  value: {
    title: string;
    subtitle: string;
    backgroundImage: string;
  };
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
}

interface HomeBannerApiResponse {
  statusCode: number;
  success: boolean;
  message: string;
  meta: any;
  data: HomeBannerData;
}

// Static fallback data
const staticBannerData = {
  title: "Empowering Mental Health Support",
  subtitle:
    "Our platform provides 24/7 access to professional mental health support tailored for corporate clients.",
  backgroundImage: banner.src,
};

const HomeBanner = () => {
  const [bannerData, setBannerData] = useState(staticBannerData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [useStaticData, setUseStaticData] = useState(false);

  useEffect(() => {
    const fetchBannerData = async () => {
      try {
        setLoading(true);
        setError(null);
        setUseStaticData(false);

        const response = await fetch(
          `${BASE_URL_LOCAL}/landing-pages/home_banner`,
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch banner data: ${response.status}`);
        }

        const result: HomeBannerApiResponse = await response.json();

        if (result.success && result.data?.value) {
          const imageUrl = getImagePath(result.data.value.backgroundImage);
          // Test if the image loads
          const imgTest = new Image();
          imgTest.onload = () => {
            // Use data from backend if image loads successfully
            setBannerData({
              title: result.data.value.title || staticBannerData.title,
              subtitle: result.data.value.subtitle || staticBannerData.subtitle,
              backgroundImage: imageUrl,
            });
          };
          imgTest.onerror = () => {
            console.warn("Fetched image failed to load, using static fallback");
            setBannerData(staticBannerData);
            setUseStaticData(true);
          };
          imgTest.src = imageUrl;
        } else {
          throw new Error(result.message || "Invalid banner data format");
        }
      } catch (err) {
        console.error("Error fetching banner data:", err);
        setError(
          err instanceof Error ? err.message : "Failed to load banner data",
        );
        setBannerData(staticBannerData);
        setUseStaticData(true);
      } finally {
        setLoading(false);
      }
    };

    fetchBannerData();
  }, []);

  // Show loading state
  if (loading) {
    return (
      <div
        className="h-screen w-full bg-cover bg-center bg-no-repeat rounded-xl"
        style={{ backgroundImage: `url(${staticBannerData.backgroundImage})` }}
      >
        <div className="flex items-center justify-start h-full px-6 md:px-24 text-white">
          <div className="animate-pulse">
            <div className="h-12 md:h-20 bg-white/20 rounded w-3/4 mb-6"></div>
            <div className="h-6 bg-white/20 rounded w-1/2 mb-4"></div>
            <div className="h-12 w-48 bg-white/20 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  // Show error state with option to retry
  if (error && useStaticData) {
    return (
      <div
        className="h-screen w-full bg-cover bg-center bg-no-repeat rounded-xl relative"
        style={{ backgroundImage: `url(${bannerData.backgroundImage})` }}
      >
        {/* Error notification */}
        <div className="absolute top-4 right-4 bg-yellow-500/90 text-white text-sm p-3 rounded-lg shadow-lg z-20 max-w-xs">
          <div className="flex items-start gap-2">
            <div className="flex-1">
              <p className="font-medium">Using static banner</p>
              <p className="text-xs opacity-90 mt-1">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-2 text-xs underline hover:no-underline"
              >
                Retry
              </button>
            </div>
          </div>
        </div>

        <div className="absolute inset-0 bg-black/30 rounded-xl"></div>

        <div className="relative flex items-center justify-start h-full px-6 md:px-24 text-white z-10">
          <div>
            <h1
              className={`${grotesk.className} text-4xl md:text-7xl font-semibold max-w-[706px]`}
            >
              {bannerData.title}
            </h1>
            <p
              className={`${inter.className} max-w-lg mt-6 text-lg font-normal`}
            >
              {bannerData.subtitle}
            </p>
            <Link href="/services">
              <Button className="rounded-3xl mt-8 h-12 bg-[#2BB673] hover:bg-[#2BB673]/90 shadow-[inset_0_-2px_1px_0_rgba(0,0,0,0.2)] text-white text-base font-semibold px-1.5 pl-4 flex items-center">
                Book an Appointment now
                <span className="ml-2 flex items-center justify-center w-9 h-9 bg-white rounded-full">
                  <MoveUpRight color="black" />
                </span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Normal display with fetched or static data
  return (
    <div
      className="h-screen w-full bg-cover bg-center bg-no-repeat rounded-xl relative"
      style={{
        backgroundImage: `url('${bannerData.backgroundImage}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Data source indicator (only in development) */}
      {process.env.NODE_ENV === "development" && (
        <div className="absolute top-4 left-4 bg-black/70 text-white text-xs px-2 py-1 rounded z-20">
          {useStaticData ? "Static Data" : "Fetched Data"}
        </div>
      )}

      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30 rounded-xl"></div>

      <div className="relative flex items-center justify-start h-full px-6 md:px-24 text-white z-10">
        <div>
          <h1
            className={`${grotesk.className} text-4xl md:text-7xl font-semibold max-w-[706px]`}
          >
            {bannerData.title}
          </h1>
          <p className={`${inter.className} max-w-lg mt-6 text-lg font-normal`}>
            {bannerData.subtitle}
          </p>
          <Link href="/services">
            <Button className="rounded-3xl mt-8 h-12 bg-[#2BB673] hover:bg-[#2BB673]/90 shadow-[inset_0_-2px_1px_0_rgba(0,0,0,0.2)] text-white text-base font-semibold px-1.5 pl-4 flex items-center">
              Book an Appointment now
              <span className="ml-2 flex items-center justify-center w-9 h-9 bg-white rounded-full">
                <MoveUpRight color="black" />
              </span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomeBanner;
