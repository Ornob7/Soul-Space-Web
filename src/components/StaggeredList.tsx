"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { staggerContainer, fadeInUp } from "@/lib/animations";

interface StaggeredListProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export default function StaggeredList({
  children,
  className = "",
  staggerDelay = 0.1,
}: StaggeredListProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.2 }}
      custom={staggerDelay}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggeredItem({ children }: { children: ReactNode }) {
  return <motion.div variants={fadeInUp as any}>{children}</motion.div>;
}
