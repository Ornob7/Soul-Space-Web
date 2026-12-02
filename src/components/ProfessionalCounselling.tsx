"use client";

import React from "react";
import { motion } from "framer-motion";
import { grotesk } from "./fonts/fonts";
import Image from "next/image";
import bgbanner2 from "../../public/bgbanner2.png";
import phone from "../../public/phone.png";
import greenlogo from "../../public/greenlogo.png";

const ProfessionalCounselling = () => {
  return (
    <motion.div
      className="container pt-24"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      {/* Heading */}
      <div className={`${grotesk.className} text-center space-y-4`}>
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.1,
            ease: [0.43, 0.13, 0.23, 0.96],
          }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-semibold text-[#01292D]"
        >
          Professional Counseling
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.3,
          }}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-semibold text-[#01292D] opacity-50"
        >
          Made simple and accessible
        </motion.h2>
      </div>

      {/* Main Section */}
      <div className="relative pt-16">
        {/* Background container */}
        <div
          className="relative w-full h-[700px] md:h-auto bg-cover bg-top bg-no-repeat rounded-xl overflow-hidden flex flex-col md:flex-row items-center justify-center pt-10"
          style={{ backgroundImage: `url(${bgbanner2.src})` }}
        >
          {/* Phone — shared between mobile and desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, delay: 0.2 },
            }}
            viewport={{ once: true }}
            className="relative z-10 w-[80%] sm:w-[60%] lg:w-[70%] max-w-[620px]"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Image
                className="w-full h-auto"
                src={phone}
                alt="phone"
                priority
              />
            </motion.div>
          </motion.div>

          {/*left absolute card ── */}
          <motion.div
            className="absolute top-0 md:top-1/2 md:-translate-y-[135%] left-0 lg:left-10 z-20 max-w-[260px]"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="bg-white/60 backdrop-blur-md p-4 rounded-lg">
              <Image
                className="w-10 md:w-12 lg:w-14"
                src={greenlogo}
                alt="logo"
                priority
              />
              <p className="text-sm md:text-base mt-3 font-medium text-[#023439]">
                We provide 24/7 mental health support through professional
                psychologists, ensuring your employees well-being is
                prioritized.
              </p>
            </div>
          </motion.div>

          {/* ──right absolute card ── */}
          <motion.div
            className="absolute bottom-2 lg:top-[60%] lg:-translate-y-[60%] right-0 lg:right-16 text-left z-20 max-w-[260px]"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="bg-white/60 backdrop-blur-md p-4 rounded-lg">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-tr from-[#2BB673] to-[#04130c] bg-clip-text text-transparent leading-tight">
                24/7
              </h1>
              <p className="text-sm md:text-base mt-3 font-medium text-[#023439]">
                We provide 24/7 mental health support through professional
                psychologists, ensuring your employees well-being is
                prioritized.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfessionalCounselling;
