import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  format,
  isToday,
  isYesterday,
  differenceInCalendarDays,
  isThisWeek,
} from "date-fns";
import { ISectionData } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function calculateDiscountPrice(
  price: number,
  discount: number,
  discountType: "fixed" | "percentage",
): number {
  if (discountType === "fixed") {
    return price - discount;
  } else {
    return price - (price * discount) / 100;
  }
}

export function calculateDiscountPercentage(
  price: number,
  discount: number,
  type: "fixed" | "percentage",
) {
  if (type === "fixed") {
    return (discount / price) * 100; // calculate percentage from fixed value
  } else {
    return discount; // already a percentage
  }
}

export function calculateDays(date: string | null) {
  if (!date) return 0;
  const oneDay = 24 * 60 * 60 * 1000; // hours*minutes*seconds*milliseconds
  const firstDate = new Date(date);
  const secondDate = new Date();
  const diffDays = Math.round(
    Math.abs((firstDate.getTime() - secondDate.getTime()) / oneDay),
  );
  return diffDays;
}

export function formatMessageTime(dateString: string) {
  const date = new Date(dateString);

  if (isToday(date)) {
    // Today → show only time
    return format(date, "h:mm a");
  }

  if (isYesterday(date)) {
    // Yesterday → show "Yesterday" + time
    return `Yesterday, ${format(date, "h:mm a")}`;
  }

  const diffDays = differenceInCalendarDays(new Date(), date);

  if (diffDays < 7 && isThisWeek(date)) {
    // This week → show day name + time
    return `${format(date, "EEEE")}, ${format(date, "h:mm a")}`;
  }

  // Older than a week → show date + time
  return `${format(date, "MMM d, yyyy")}, ${format(date, "h:mm a")}`;
}

export function formatSeconds(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  const pad = (num: number) => String(num).padStart(2, "0");

  if (hrs > 0) {
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  } else {
    return `${pad(mins)}:${pad(secs)}`;
  }
}

export const getSection = <T>(
  key: string,
  data: ISectionData[] | null | undefined,
  error: any,
): T | null => {
  if (!data || error) return null;
  const section = data.find((item) => item.key === key);
  return section?.value ?? null;
};
