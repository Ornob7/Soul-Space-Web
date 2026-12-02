"use client";

import React from "react";
import { motion } from "framer-motion";
import { grotesk, inter } from "./fonts/fonts";
import Image from "next/image";
import { Clock } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

import { useFetch } from "@/lib/reactQuery";
import { apiRoutes } from "@/lib/route";
import { IAPIResponse, ICounsellingService } from "@/types";
import { getImagePath } from "@/lib/getImagePath";
import TakaIcon from "./TakaIcon";
import { Skeleton } from "./ui/skeleton";

const YourMentalHealthMatters = () => {
  return (
    <motion.div
      className="container section-space"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* Badge */}
      <motion.p
        className="bg-[#CCEDEE99] text-[#245E94] py-1 px-3 font-medium rounded-full w-max mx-auto"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.6,
          delay: 0.1,
          ease: [0.34, 1.56, 0.64, 1],
        }}
      >
        Services
      </motion.p>

      {/* Main Title */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.8,
          delay: 0.2,
          ease: [0.43, 0.13, 0.23, 0.96],
        }}
        className={`${grotesk.className} text-[#01292D] text-4xl sm:text-5xl lg:text-6xl mt-8 text-center`}
      >
        Your Mental Health Matters
      </motion.h1>

      <div className="pt-16">
        <Services />
      </div>
    </motion.div>
  );
};

export default YourMentalHealthMatters;

const Services = () => {
  const { data, isLoading } = useFetch<IAPIResponse<ICounsellingService[]>>(
    apiRoutes.counsellingTypes.getAllActiveCounsellingTypes,
    {
      limit: 3,
      sortOrder: "ASC",
    },
  );
  if (isLoading)
    return (
      <div className="w-full grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-gray-200 shadow-xl flex flex-col h-full overflow-hidden"
          >
            {/* Image */}
            <div className="relative w-full h-[200px] md:h-[240px]">
              <Skeleton className="h-full w-full rounded-t-2xl" />
            </div>

            {/* Content */}
            <div className="flex flex-col flex-grow px-8 py-6 space-y-4">
              {/* Title */}
              <Skeleton className="h-7 w-3/4 rounded-md" />

              {/* Description */}
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-5/6 rounded-md" />

              {/* Duration badge */}
              <Skeleton className="h-7 w-[140px] rounded-full mt-2" />

              {/* Price */}
              <Skeleton className="h-6 w-40 rounded-md mt-2" />

              {/* Push button to bottom */}
              <div className="mt-auto">
                <Skeleton className="h-12 w-full rounded-xl my-6" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  const services = data?.data ?? [];
  return (
    <motion.div
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.15,
            delayChildren: 0.3,
          },
        },
      }}
    >
      {services.map((service) => (
        <motion.div
          key={service.id}
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.6,
                ease: [0.43, 0.13, 0.23, 0.96],
              },
            },
          }}
          whileHover={{
            y: -8,
            transition: { duration: 0.3 },
          }}
          className="rounded-2xl border border-gray-200 shadow-xl flex flex-col h-full"
        >
          <motion.div
            initial={{ scale: 1.1, opacity: 0.8 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative w-full rounded-t-2xl h-[200px] md:h-[240px]"
          >
            <Image
              fill
              className="object-cover w-full rounded-t-2xl"
              src={getImagePath(service?.thumbnail)}
              alt={service?.title}
              priority
            />
          </motion.div>

          <div className="flex flex-col flex-grow px-8 py-6">
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className={`${grotesk.className} text-[#01292D] text-2xl font-medium`}
            >
              {service?.title}
            </motion.h3>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className={`${inter.className} text-[#01292D] text-base font-light mt-2`}
            >
              {service?.description}
            </motion.p>

            <div className="mt-6">
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="bg-[#E5EAEB] max-w-[140px] text-base text-black flex py-1 px-2 font-medium rounded-full"
              >
                <span className="mr-1">
                  <Clock />
                </span>
                {service?.duration} minutes
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
                className={`${inter.className} text-lg font-bold text-[#2BB673] flex items-center mt-3.5`}
              >
                <TakaIcon /> {service?.price_min}-{service?.price_max} BDT
              </motion.p>
            </div>

            {/* Push button to bottom */}
            <div className="mt-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.8,
                  type: "spring",
                  stiffness: 200,
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link href={`/services/counselors?type=${service?.id}`}>
                  <Button className="bg-[#023439] text-lg font-semibold text-white w-full my-6 px-6 py-3">
                    Get Started Now
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};
