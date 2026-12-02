"use client";

import { motion } from "framer-motion";
import {
  Timeline,
  TimelineContent,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from "@/components/ui/timeline";

interface TimelineItemType {
  title: string;
  description: string;
}

export default function Timelinelp({
  items,
}: {
  items: TimelineItemType[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <Timeline defaultValue={3}>
        {items.map((item, index) => (
          <TimelineItem
            key={index}
            step={index + 1}
            className="group-data-[orientation=vertical]/timeline:ms-10"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{
                opacity: 1,
                x: 0,
                transition: {
                  duration: 0.6,
                  delay: index * 0.3,
                },
              }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <TimelineHeader>
                <TimelineSeparator className="group-data-[orientation=vertical]/timeline:-left-7" />

                <TimelineTitle className="mt-0.5">
                  {item.title}
                </TimelineTitle>

                <TimelineIndicator className="bg-[#2BB673] flex size-6 items-center justify-center border-none group-data-[orientation=vertical]/timeline:-left-7">
                  {index + 1}
                </TimelineIndicator>
              </TimelineHeader>

              <TimelineContent>
                {item.description}
              </TimelineContent>
            </motion.div>
          </TimelineItem>
        ))}
      </Timeline>
    </motion.div>
  );
}