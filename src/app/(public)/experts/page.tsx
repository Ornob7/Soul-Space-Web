import { grotesk } from "@/components/fonts/fonts";
import Image from "next/image";
import BottomBanner from "@/components/BottomBanner";
import { apiRoutes } from "@/lib/route";
import { IAPIResponse, MeetOurExperts } from "@/types";
import { getImagePath } from "@/lib/getImagePath";
import Link from "next/link";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { fetchApi } from "@/lib/fetcher";
import Pagination from "@/components/Pagination";

export const metadata: Metadata = createPageMetadata({
  title: "Meet Our Specialists | Soul Space",
  description:
    "Browse the mental health specialists available through Soul Space and connect with the right professional for your needs.",
  path: "/experts",
});

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

const ExpertPage = async ({ searchParams }: PageProps) => {
  const { page } = await searchParams;
  let experts: MeetOurExperts[] = [];
  let meta = {
    total: 0,
    page: 1,
    limit: 20,
  };
  try {
    const { data } = await fetchApi.get<IAPIResponse<MeetOurExperts[]>>(
      `${apiRoutes.users.meetOurExperts}?page=${page ?? 1}`,
    );
    experts = data?.data ?? [];
    meta = data?.meta ?? meta;
  } catch {
    experts = [];
    meta = {
      total: 0,
      page: 1,
      limit: 20,
    };
  }

  return (
    <>
      <section className="bg-white">
        <div className="container section-space mt-16 text-[#01292D] space-y-10">
          <div className="space-y-6">
            <h1 className={`${grotesk.className} lg:text-left about-heading`}>
              Meet Our Specialist
            </h1>
            <p className="text-lg font-normal text-center lg:text-left">
              Dedicated professionals committed to your mental well-being.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {experts.length === 0 ? (
              <p className="col-span-full text-center text-gray-600">
                No specialists available at the moment.
              </p>
            ) : (
              experts.map((person: MeetOurExperts) => (
                <Link
                  href={`/services/counselors?specialist=${encodeURIComponent(
                    (person?.profile?.specialist ?? "")?.toLowerCase(),
                  )}`}
                  key={person.id}
                  className="flex flex-col bg-white rounded-lg shadow-md p-4 h-full
                             hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="w-full h-48 relative mb-4">
                    <Image
                      src={getImagePath(person?.profile?.avatar ?? "")}
                      alt={person?.profile?.name}
                      fill
                      className="object-cover rounded-md"
                    />
                  </div>
                  <div className="flex flex-col flex-grow">
                    <h2 className="text-xl font-semibold">
                      {person?.profile?.name}
                    </h2>
                    <h3 className="text-lg font-normal text-gray-600">
                      {person?.profile?.specialist}
                    </h3>
                    <p className="text-base font-normal mt-2 flex-grow">
                      {person?.profile?.bio}
                    </p>
                  </div>
                </Link>
              ))
            )}
          </div>

          {/* Count + Pagination */}
          <Pagination
            currentPage={meta.page}
            total={meta.total}
            limit={meta.limit}
            basePath={"/experts"}
          />
        </div>
      </section>
      <BottomBanner firstColor="bg-white" />
    </>
  );
};

export default ExpertPage;
