"use client";
import { Dot, MoveUpRight } from "lucide-react";
import React from "react";
import { grotesk, inter } from "../fonts/fonts";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import { IAPIResponse, ITestGame } from "@/types";
import { useLoadMore } from "@/lib/reactQuery";
import { apiRoutes } from "@/lib/route";
import { TestGameSkeletonCard } from "./TestGameSkeletonCard";
import { getImagePath } from "@/lib/getImagePath";

type Props = {
  initialData: IAPIResponse<ITestGame[]>;
};
function TestAndGames({ initialData }: Props) {
  const { data, isLoading, hasNextPage, fetchNextPage, isFetchingNextPage } =
    useLoadMore<ITestGame[]>(
      apiRoutes.testAndGame.getAllActiveTestAndGame,
      undefined,
      [
        {
          data: initialData?.data,
          meta: initialData?.meta,
        },
      ],
    );
  if (isLoading) {
    return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((_, index) => (
          <TestGameSkeletonCard key={index} />
        ))}
      </div>
    );
  }

  const testAndGames = data?.pages?.flatMap((page) => page?.data ?? []) ?? [];
  return (
    <div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* card 1*/}
        {testAndGames?.map((testAndGame: ITestGame) => {
          const isWordPuzzleGame =
            testAndGame?.type === "game" &&
            (testAndGame?.title.toLowerCase() === "word puzzle" ||
              testAndGame?.title.toLowerCase() === "wordpuzzle");
          return (
            <div
              key={testAndGame?.id}
              className="rounded-2xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.15)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.25)] transition-shadow duration-300 p-4"
            >
              {/* text */}
              <div className="space-y-3 p-4 pb-8">
                <p className="text-sm font-medium flex items-center uppercase">
                  <Dot color="orange" />
                  {testAndGame?.type === "test" ? "Self Test" : "Game"}
                </p>
                <h2 className={`${grotesk.className} text-2xl font-medium`}>
                  {testAndGame?.title}
                </h2>
                <p className={`${inter.className} text-base font-light`}>
                  {testAndGame?.description}
                </p>
              </div>
              {/* image */}
              <div className="w-full h-[200px] md:h-[240px] relative rounded-sm">
                <Image
                  fill
                  className="object-cover rounded-sm"
                  src={getImagePath(testAndGame?.thumbnail ?? "")}
                  alt={testAndGame?.title ?? ""}
                />
              </div>
              <Link
                href={
                  isWordPuzzleGame
                    ? `/game/wordpuzzle`
                    : `/testAndGames/${testAndGame?.id}`
                }
                className="flex justify-center items-center"
              >
                <Button className="rounded-3xl my-8 h-9 bg-[#023439]  shadow-[inset_0_-2px_1px_0_rgba(0,0,0,0.2)] text-white text-base font-semibold px-1.5 pl-4 flex items-center">
                  Start now
                  <span className="ml-2 flex items-center justify-center w-6 h-6 bg-white rounded-full">
                    <MoveUpRight color="black" />
                  </span>
                </Button>
              </Link>
            </div>
          );
        })}
        {isFetchingNextPage && (
          <>
            {[1, 2, 3].map((_, index) => (
              <TestGameSkeletonCard key={index} />
            ))}
          </>
        )}
      </div>
      {hasNextPage && (
        <Button
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
          className="text-xs py-2 h-max w-full"
          variant={"outline"}
          size={"sm"}
        >
          See More
        </Button>
      )}
    </div>
  );
}

export default TestAndGames;
