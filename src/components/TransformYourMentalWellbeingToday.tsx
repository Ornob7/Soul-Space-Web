"use client";

import React from "react";
import { motion } from "framer-motion";
import { grotesk, inter } from "./fonts/fonts";
import { CassetteTape, Gamepad2, Video } from "lucide-react";
import Image from "next/image";
import phone5thpage from "../../public/phone5thpage.png";

const FeatureCard = ({ icon: Icon, title, description, animX, delay }: any) => (
  <motion.div
    initial={{ opacity: 0.3, x: animX }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, delay, ease: [0.43, 0.13, 0.23, 0.96] }}
    whileHover={{ scale: 1.05, y: -5, transition: { duration: 0.3 } }}
    className="bg-white p-3 sm:p-4 rounded-2xl shadow-xl flex flex-col justify-center items-center text-center h-full"
  >
    <Icon className="video-5thpage" color="#D4F0E3" />
    <h2 className={`${grotesk.className} heading-5thpage`}>{title}</h2>
    <p className={`${inter.className} para-5thpage`}>{description}</p>
  </motion.div>
);

/* ── Phone + animated ring — reused in both layouts ── */
const PhoneWithRing = () => (
  <div
    className="relative flex justify-center items-center"
    style={{ width: "clamp(80%, 28vw, 572px)" }}
  >
    {/* Spinning ring */}
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      className="absolute inset-0 flex justify-center items-center"
    >
      <motion.svg
        className="w-[130%] h-auto"
        viewBox="0 0 200 200"
        style={{ filter: "drop-shadow(0 10px 15px rgba(0,0,0,0.1))" }}
      >
        <circle
          cx="100"
          cy="100"
          r="80"
          stroke="#E5E7EB"
          strokeWidth="6"
          fill="none"
          opacity="0.5"
        />
        <motion.circle
          cx="100"
          cy="100"
          r="80"
          stroke="#2BB673"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="502"
          strokeDashoffset="502"
          style={{ filter: "drop-shadow(0 0 8px rgba(43,182,115,0.4))" }}
          animate={{ strokeDashoffset: [502, 0, 502], rotate: [0, 180, 360] }}
          transition={{
            duration: 4,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop",
          }}
          transform="rotate(-90 100 100)"
        />
        <motion.circle
          cx="100"
          cy="100"
          r="70"
          stroke="#2BB673"
          strokeWidth="2"
          fill="none"
          strokeOpacity="0.2"
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.svg>
    </motion.div>

    {/* Floating phone */}
    <motion.div
      className="relative mx-auto"
      style={{ zIndex: 10, width: "70%", maxWidth: "330px" }}
      initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
      whileInView={{
        opacity: 1,
        scale: 1,
        rotate: 0,
        transition: {
          duration: 1.2,
          delay: 0.3,
          type: "spring",
          stiffness: 100,
          damping: 15,
        },
      }}
      viewport={{ once: true }}
      animate={{ y: [0, -10, 0] }}
      transition={{
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          repeatType: "reverse",
        },
      }}
    >
      <Image
        className="w-full h-auto"
        src={phone5thpage}
        alt="Mental wellbeing app phone interface"
        priority
      />
    </motion.div>
  </div>
);

const TransformYourMentalWellbeingToday = () => {
  return (
    <div className="bg-gradient-to-t from-[#D4F0E3] to-[#FFFFFF]">
      <motion.div
        className="container section-space"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="space-y-4 max-w-3xl mx-auto pb-10 sm:pb-14 lg:pb-20">
          <motion.p
            className="bg-[#CCEDEE99] text-[#245E94] w-max mx-auto py-1 px-3 font-medium rounded-full"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.1,
              ease: [0.34, 1.56, 0.64, 1],
            }}
          >
            Features
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: [0.43, 0.13, 0.23, 0.96],
            }}
            className={`${grotesk.className} text-[#01292D] text-2xl sm:text-4xl md:text-5xl lg:text-[72px] mt-4 sm:mt-8 text-center px-4 leading-tight`}
          >
            Transform Your Mental Well-Being Today
          </motion.h1>
        </div>

        {/* ══════════════════════════════════════════════
            MOBILE LAYOUT (xs only, hidden on sm+)
            Phone on top → 2×2 card grid below
        ══════════════════════════════════════════════ */}
        <div className="flex flex-col items-center gap-10 sm:hidden">
          <div className="grid grid-cols-2 gap-5 w-full">
            <FeatureCard
              icon={Video}
              title="24/7 Support"
              description="Always-on access to psychologists whenever employees need help."
              animX={-30}
              delay={0.3}
            />
            <FeatureCard
              icon={Video}
              title="Guided Meditation"
              description="Simple expert-led meditations for daily calm and focus."
              animX={30}
              delay={0.4}
            />
          </div>
          {/* Phone centred */}
          <div
            className="w-full flex justify-center"
            style={{ width: "clamp(100%, 60vw, 330px)" }}
          >
            <PhoneWithRing />
          </div>

          {/* 2×2 card grid */}
          <div className="grid grid-cols-2 gap-5 w-full">
            <FeatureCard
              icon={CassetteTape}
              title="Multiple Channels"
              description="Connect through video, audio, or live chat with ease."
              animX={-30}
              delay={0.5}
            />
            <FeatureCard
              icon={Gamepad2}
              title="Stress Relief Tools"
              description="Quick games and activities to refresh the mind anytime."
              animX={30}
              delay={0.6}
            />
          </div>
        </div>

        {/* ══════════════════════════════════════════════
            DESKTOP LAYOUT (sm+, hidden on xs)
            [left cards] [phone] [right cards] — 3-col grid
        ══════════════════════════════════════════════ */}
        <div
          className="hidden sm:grid items-center gap-3 sm:gap-4 lg:gap-6"
          style={{
            gridTemplateColumns: `
                minmax(0, 1fr)
                clamp(180px, 40vw, 572px)
                minmax(0, 1fr)
            `,
          }}
        >
          {/* Left column */}
          <div className="flex flex-col gap-3 sm:gap-4 lg:gap-6 xl:gap-10">
            <FeatureCard
              icon={Video}
              title="24/7 Support"
              description="Always-on access to psychologists whenever employees need help."
              animX={-50}
              delay={1.0}
            />
            <FeatureCard
              icon={CassetteTape}
              title="Multiple Channels"
              description="Connect through video, audio, or live chat with ease."
              animX={-50}
              delay={0.7}
            />
          </div>

          {/* Phone centred */}
          <div className="flex justify-center">
            <PhoneWithRing />
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-3 sm:gap-4 lg:gap-6 xl:gap-10">
            <FeatureCard
              icon={Video}
              title="Guided Meditation"
              description="Simple expert-led meditations for daily calm and focus."
              animX={50}
              delay={0.4}
            />
            <FeatureCard
              icon={Gamepad2}
              title="Stress Relief Tools"
              description="Quick games and activities to refresh the mind anytime."
              animX={50}
              delay={0.55}
            />
          </div>
        </div>

        {/* Decorative blobs */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 0.3, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute bottom-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-[#2BB673]/10 rounded-full blur-3xl pointer-events-none"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 0.2, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute top-20 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[#2BB673]/10 rounded-full blur-3xl pointer-events-none"
        />
      </motion.div>
    </div>
  );
};

export default TransformYourMentalWellbeingToday;
