"use client";

import { getImagePath } from "@/lib/getImagePath";
import { useFetch } from "@/lib/reactQuery";
import { apiRoutes } from "@/lib/route";
import { IAPIResponse, MeetOurExperts } from "@/types";
import { motion } from "framer-motion";
import Image from "next/image";
import { Skeleton } from "./ui/skeleton";
import Link from "next/link";

export default function TeamsPage() {
  const { data, isLoading } = useFetch<IAPIResponse<MeetOurExperts[]>>(
    apiRoutes.users.meetOurExperts,
    {
      limit: 10,
    },
  );
  if (isLoading)
    return (
      <div className="grid gap-2 md:gap-8 grid-cols-5 md:grid-cols-5 mt-10">
        {[1, 2, 3, 4, 5].map((_, index) => (
          <div
            key={index}
            className="rounded-2xl px-2 overflow-hidden bg-white/50 flex flex-col shadow-sm"
          >
            {/* Image Skeleton */}
            <div className="relative h-24 md:h-40">
              <Skeleton className="h-full w-full rounded-2xl" />
            </div>

            {/* Content */}
            <div className="py-5 flex flex-col flex-grow space-y-3">
              {/* Title */}
              <Skeleton className="h-4 md:h-5 w-3/4 rounded-md" />

              {/* Description */}
              <Skeleton className="h-3 w-full rounded-md" />
              <Skeleton className="h-3 w-5/6 rounded-md" />
              <Skeleton className="h-3 w-4/6 rounded-md" />
            </div>
          </div>
        ))}
      </div>
    );
  const teamData = data?.data ?? [];
  return (
    <main className="bg-transparent">
      <motion.div
        className="grid gap-2 md:gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1,
              delayChildren: 0.2,
            },
          },
        }}
      >
        {teamData?.map((item, index) => (
          <Link
            key={item.id}
            href={`/services/counselors?specialist=${encodeURIComponent(
              (item?.profile?.specialist ?? "")?.toLowerCase(),
            )}`}
          >
            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  y: 40,
                  scale: 0.9,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: 0.6,
                    ease: [0.43, 0.13, 0.23, 0.96],
                  },
                },
              }}
              whileHover={{
                scale: 1.05,
                y: -10,
                transition: { duration: 0.3 },
              }}
              className="rounded-2xl overflow-hidden bg-white/50 flex flex-col hover:shadow-xl transition-all duration-300"
            >
              <motion.div
                className="relative w-full aspect-square"
                initial={{ scale: 1.1, opacity: 0.8 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.05 + 0.3,
                }}
              >
                <Image
                  src={getImagePath(item?.profile?.avatar ?? "")}
                  alt={item?.profile?.name}
                  fill
                  className="object-cover rounded-2xl"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </motion.div>

              <div className="py-5 px-2 flex flex-col flex-grow">
                <motion.h2
                  className="text-sm md:text-base font-semibold text-gray-900 capitalize"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.05 + 0.4,
                  }}
                >
                  {item?.profile?.name}
                </motion.h2>

                <motion.p
                  className="text-gray-600 text-xs md:text-sm font-light mt-2 flex-grow"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.05 + 0.5,
                  }}
                >
                  {item?.profile?.bio}
                </motion.p>
              </div>
            </motion.div>
          </Link>
        ))}
      </motion.div>
    </main>
  );
}
