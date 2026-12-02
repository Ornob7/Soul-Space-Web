"use client";

import React from "react";
import { motion } from "framer-motion";
import { grotesk } from "./fonts/fonts";
import Link from "next/link";
import { Button } from "./ui/button";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import cardstack from "../../public/cardstack.png";
import { IEnrichYourMentalPallete } from "@/types";
import { getImagePath } from "@/lib/getImagePath";

type Props = {
  sectionData: IEnrichYourMentalPallete["value"];
};
const EnrichYourMentalPallete = ({ sectionData }: Props) => {
  return (
    <motion.div
      className="container section-space space-y-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* Badge */}
      <div>
        <motion.p
          className="bg-[#CCEDEE99] text-[#245E94] w-[91px] mx-auto text-center font-medium rounded-full"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 0.1,
            ease: [0.34, 1.56, 0.64, 1],
          }}
        >
          Resources
        </motion.p>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.2,
            ease: [0.43, 0.13, 0.23, 0.96],
          }}
          className={`${grotesk.className} text-[#01292D] max-w-[768px] mx-auto text-3xl md:text-[72px] mt-8 text-center`}
        >
          {sectionData.header}
        </motion.h1>
      </div>

      {/* Cards container */}
      <motion.div
        className="flex flex-col md:flex-row gap-6 mt-20 text-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.2,
              delayChildren: 0.3,
            },
          },
        }}
      >
        {/* Left card */}
        <motion.div
          variants={{
            hidden: { opacity: 0, x: -50 },
            visible: {
              opacity: 1,
              x: 0,
              transition: {
                duration: 0.7,
                ease: [0.43, 0.13, 0.23, 0.96],
              },
            },
          }}
          whileHover={{
            y: -5,
            transition: { duration: 0.3 },
          }}
          className="bg-[#023439] w-full md:w-1/2 rounded-md"
        >
          {/* Top part heading */}
          <div className="p-10">
            <motion.p
              className="text-[#6ACB9D] text-base font-medium"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              Courses
            </motion.p>

            <motion.h1
              className={`${grotesk.className} text-3xl md:text-5xl mt-3`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              {sectionData.leftTitle}
            </motion.h1>

            <motion.p
              className="text-base font-normal mt-2 mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
            >
              {sectionData.leftDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.8,
                type: "spring",
                stiffness: 200,
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link href="/courses">
                <Button className="bg-transparent border-1 border-gray-500/30 rounded-4xl py-3.5">
                  <span className="text-white text-base font-medium pl-3.5 pr-1">
                    Get started now
                  </span>{" "}
                  <MoveUpRight color="white" />
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Bottom part cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.9,
            }}
            className="w-full h-[250px] sm:h-[300px] md:h-[350px] xl:h-[437px] relative overflow-hidden"
          >
            <div className="absolute bottom-0 right-0 ">
              <Image src={cardstack} alt="card stack" priority />
            </div>
          </motion.div>
        </motion.div>

        {/* Right card container */}
        <div className="w-full flex flex-col gap-6 md:w-1/2 h-auto">
          {/* Top right card */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.7,
                  ease: [0.43, 0.13, 0.23, 0.96],
                },
              },
            }}
            whileHover={{
              y: -5,
              transition: { duration: 0.3 },
            }}
            className="h-1/2 bg-cover bg-center bg-no-repeat rounded-xl p-8"
            style={{
              backgroundImage: `url(${sectionData.rightTopImage ? getImagePath(sectionData.rightTopImage) : "/phoneinhand.png"})`,
              backgroundColor: "rgba(0,0,0,0.5)",
              backgroundBlendMode: "multiply",
            }}
          >
            <motion.p
              className="text-[#6ACB9D] text-base font-medium"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              Stress test
            </motion.p>

            <motion.h1
              className={`${grotesk.className} text-3xl md:text-5xl mt-3`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              {sectionData.rightTopTitle}
            </motion.h1>

            <motion.p
              className="text-base font-normal mt-2 mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
            >
              {sectionData.rightTopDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.8,
                type: "spring",
                stiffness: 200,
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link href="/testAndGames">
                <Button className="bg-transparent border-1 border-gray-500/30 rounded-4xl py-3.5">
                  <span className="text-white text-base font-medium pl-3.5 pr-1">
                    Get started now
                  </span>{" "}
                  <MoveUpRight color="white" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Bottom right card */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.7,
                  delay: 0.1,
                  ease: [0.43, 0.13, 0.23, 0.96],
                },
              },
            }}
            whileHover={{
              y: -5,
              transition: { duration: 0.3 },
            }}
            className="relative h-1/2 bg-[#22915C] rounded-xl p-8 overflow-hidden"
          >
            <div className="relative z-10 flex flex-col justify-center">
              <motion.p
                className="text-white text-base font-medium"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                Game
              </motion.p>

              <motion.h1
                className={`${grotesk.className} text-3xl md:text-5xl mt-3`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
              >
                {sectionData.rightBottomTitle}
              </motion.h1>

              <motion.p
                className="text-base font-normal mt-2 mb-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
              >
                {sectionData.rightBottomDescription}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.9,
                  type: "spring",
                  stiffness: 200,
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link href="/testAndGames">
                  <Button className="bg-transparent border-1 border-gray-500/30 rounded-4xl py-3.5 w-5/12">
                    <span className="text-white text-base font-medium pl-3.5 pr-1">
                      Discover
                    </span>{" "}
                    <MoveUpRight color="white" />
                  </Button>
                </Link>
              </motion.div>
            </div>

            <motion.div
              className="absolute z-0 right-10 top-10"
              initial={{ opacity: 0, scale: 1.3, rotate: -5 }}
              whileInView={{ opacity: 0.8, scale: 1.25, rotate: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 1,
                delay: 1.0,
                ease: [0.43, 0.13, 0.23, 0.96],
              }}
            >
              <Image
                className="w-full"
                src={getImagePath(sectionData.rightBottomImage)}
                alt="chats"
                height={600}
                width={600}
                priority
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default EnrichYourMentalPallete;
