"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ScrollTriggeredSectionProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  threshold?: number;
  amount?: number | "some" | "all";
  direction?: "up" | "down" | "left" | "right";
}

export default function ScrollTriggeredSection({ 
  children, 
  delay = 0,
  className = "",
  threshold = 0.1,
  amount = 0.2,
  direction = "up"
}: ScrollTriggeredSectionProps) {
  
  const directionMap = {
    up: { y: 40 },
    down: { y: -40 },
    left: { x: 40 },
    right: { x: -40 }
  };

  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        ...directionMap[direction as keyof typeof directionMap]
      }}
      whileInView={{ 
        opacity: 1, 
        y: 0, 
        x: 0 
      }}
      viewport={{ 
        once: true, 
        amount: amount,
        margin: "0px 0px -100px 0px" 
      }}
      transition={{ 
        duration: 0.7, 
        delay,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}