"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";
import { grotesk } from "./fonts/fonts";
import Link from "next/link";
import { Button } from "./ui/button";
import { MoveUpRight } from "lucide-react";
import { fadeInUp, slideInLeft, buttonHover } from "@/lib/animations";

import { ITwoAppsOnePurpose } from "@/types";
import { getImagePath } from "@/lib/getImagePath";

type Props = {
  sectionData: ITwoAppsOnePurpose["value"];
};
const TwoAppsOnePurpose = ({ sectionData }: Props) => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.7,
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
    hover: {
      scale: 1.03,
      y: -10,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.4,
      },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: 0.6,
        type: "spring",
        stiffness: 200,
      },
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
      },
    },
    tap: {
      scale: 0.95,
    },
  };

  const iconVariants = {
    hover: {
      x: 3,
      y: -3,
      transition: {
        duration: 0.2,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
      className="bg-gradient-to-t from-[#22915C] to-[#6ACB9D] mt-4 overflow-hidden relative"
    >
      {/* Gradient overlay for depth */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.3 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent"
      />

      <div className="relative z-10 container section-space space-y-16 sm:space-y-20">
        {/* Animated title */}
        <div className="space-y-6">
          <motion.h1
            variants={fadeInUp as any}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className={`${grotesk.className} text-white text-4xl sm:text-5xl md:text-7xl font-semibold text-center`}
          >
            {sectionData.header}
          </motion.h1>

          {/* Animated subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-white/80 text-center text-lg md:text-xl"
          >
            {sectionData.description}
          </motion.p>
        </div>

        {/* Cards container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 px-2"
        >
          {/* Card 1 - For You */}
          <motion.div
            variants={cardVariants as any}
            whileHover="hover"
            className="relative p-2 rounded-2xl backdrop-blur-xl bg-white/20 shadow-lg overflow-hidden group flex-1"
          >
            {/* Card shine effect */}
            <motion.div
              initial={{ x: "-100%", rotate: 45 }}
              whileHover={{ x: "200%" }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 z-10"
            />

            {/* Image sits behind, content flows naturally — no clipping */}
            <div className="relative overflow-hidden rounded-xl z-10">
              {/* Background image */}
              <motion.div
                initial={{ scale: 1.1, opacity: 0.8 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="absolute inset-0"
              >
                <Image
                  className="object-cover filter brightness-75 group-hover:brightness-90 transition-all duration-500"
                  src={
                    sectionData?.leftImage
                      ? getImagePath(sectionData.leftImage)
                      : "/card1.png"
                  }
                  alt="Personal mental health app for individuals"
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </motion.div>

              {/* Content in normal flow — determines card height */}
              <motion.div
                variants={contentVariants}
                className="relative z-10 flex flex-col justify-between p-5 sm:p-6 md:p-8 min-h-[320px] sm:min-h-[380px]"
              >
                <div className="max-w-xs md:max-w-sm">
                  <motion.h2
                    variants={slideInLeft as any}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    className="text-white text-2xl md:text-3xl font-bold mb-3"
                  >
                    For You
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    viewport={{ once: true }}
                    className="text-white/90 text-sm sm:text-base md:text-lg mt-2 leading-relaxed"
                  >
                    {sectionData.leftDescription}
                  </motion.p>
                </div>

                {/* Button — always visible, never clipped */}
                <motion.div
                  variants={buttonVariants as any}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="mt-6"
                >
                  <Link href="/services">
                    <motion.div variants={buttonHover}>
                      <Button className="bg-transparent text-base md:text-lg font-medium rounded-full text-white border-2 hover:border-white/50 px-6 py-6">
                        Get it now
                        <motion.span variants={iconVariants}>
                          <MoveUpRight className="ml-2" />
                        </motion.span>
                      </Button>
                    </motion.div>
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* Card 2 - For Business */}
          <motion.div
            variants={cardVariants as any}
            whileHover="hover"
            className="relative p-2 rounded-2xl backdrop-blur-xl bg-white/20 shadow-lg overflow-hidden group flex-1"
          >
            {/* Card shine effect */}
            <motion.div
              initial={{ x: "-100%", rotate: 45 }}
              whileHover={{ x: "200%" }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 z-10"
            />

            {/* Image sits behind, content flows naturally — no clipping */}
            <div className="relative overflow-hidden rounded-xl z-10">
              {/* Background image */}
              <motion.div
                initial={{ scale: 1.1, opacity: 0.8 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="absolute inset-0"
              >
                <Image
                  className="object-cover filter brightness-75 group-hover:brightness-90 transition-all duration-500"
                  src={
                    sectionData?.rightImage
                      ? getImagePath(sectionData.rightImage)
                      : "/card2.png"
                  }
                  alt="Corporate mental health solutions for businesses"
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </motion.div>

              {/* Content in normal flow — determines card height */}
              <motion.div
                variants={contentVariants}
                className="relative z-10 flex flex-col justify-between p-5 sm:p-6 md:p-8 min-h-[320px] sm:min-h-[380px]"
              >
                <div className="max-w-xs md:max-w-sm">
                  <motion.h2
                    variants={slideInLeft as any}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    className="text-white text-2xl md:text-3xl font-bold mb-3"
                  >
                    For Business
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    viewport={{ once: true }}
                    className="text-white/90 text-sm sm:text-base md:text-lg mt-2 leading-relaxed"
                  >
                    {sectionData.rightDescription}
                  </motion.p>
                </div>

                {/* Button — always visible, never clipped */}
                <motion.div
                  variants={buttonVariants as any}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="mt-6"
                >
                  <Link href="/forBusiness">
                    <motion.div variants={buttonHover}>
                      <Button className="bg-transparent text-base md:text-lg font-medium rounded-full text-white border-2 hover:border-white/50 px-6 py-6">
                        Get it now
                        <motion.span variants={iconVariants}>
                          <MoveUpRight className="ml-2" />
                        </motion.span>
                      </Button>
                    </motion.div>
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Decorative elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 0.1, scale: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          viewport={{ once: true }}
          className="absolute top-10 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 0.1, scale: 1 }}
          transition={{ delay: 1, duration: 1 }}
          viewport={{ once: true }}
          className="absolute bottom-10 right-10 w-80 h-80 bg-white/10 rounded-full blur-3xl"
        />
      </div>
    </motion.div>
  );
};

export default TwoAppsOnePurpose;
