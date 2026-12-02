import { grotesk, inter } from "@/components/fonts/fonts";
import React from "react";
import BottomBanner from "@/components/BottomBanner";
import { apiRoutes } from "@/lib/route";
import { IAPIResponse, ITestGame } from "@/types";
import TestAndGames from "@/components/testandgame/TestAndGames";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { fetchApi } from "@/lib/fetcher";

export const metadata: Metadata = createPageMetadata({
  title: "Test & Games | Soul Space",
  description:
    "Take self-assessment tests and interactive games designed to support mental wellbeing and reflection.",
  path: "/testAndGames",
});

const page = async () => {
  let testAndGames: ITestGame[] = [];
  let apiData: IAPIResponse<ITestGame[]> = {
    data: [],
    meta: { total: 0, limit: 20, page: 1 },
    success: false,
    message: "",
  };

  try {
    const { data } = await fetchApi.get<IAPIResponse<ITestGame[]>>(
      apiRoutes.testAndGame.getAllActiveTestAndGame,
    );
    testAndGames = data?.data ?? apiData.data ?? [];
    if (data) apiData = data;
  } catch {
    testAndGames = [];
    apiData = {
      data: [],
      meta: { total: 0, limit: 20, page: 1 },
      success: false,
      message: "Failed to load data",
    };
  }

  return (
    <>
      <section className="bg-white pt-16">
        {/* test and games */}

        <div className="container section-space text-[#01292D]">
          <div className="space-y-6 pb-10 sm:pb-14">
            <h1
              className={`${grotesk.className} text-4xl sm:text-5xl lg:text-6xl font-semibold`}
            >
              Test & Games
            </h1>
            <p className={`${inter.className} text-lg font-normal`}>
              A library of resources to help you or your team with any mental
              health problem
            </p>
          </div>

          {/* cards list */}
          {!testAndGames.length ? (
            <div>
              <p className={`${inter.className} text-lg font-normal`}>
                No test and game available
              </p>
            </div>
          ) : (
            <TestAndGames initialData={apiData} />
          )}
        </div>
      </section>
      <BottomBanner firstColor="bg-white" />
    </>
  );
};

export default page;
